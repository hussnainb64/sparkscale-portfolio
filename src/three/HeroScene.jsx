import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, PerformanceMonitor, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { scrollState } from '../lib/scroll'
import { markHeroReady } from '../lib/ready'
import { AURORA, LOGO_BAR, Particles, StarMaterial, StudioEnvironment, damp, pointer, useStarGeometry } from './shared'

/*
 * Composition mirrors the official mark (measured from the 1024px PNG):
 *   bar heights 188 / 297 / 406 on a 145px pitch, star radius ≈ 0.8 pitch,
 *   star centre one pitch to the right of the tallest bar, 438px above the baseline.
 * Units: 1 pitch = 1 world unit, tallest bar = 3 units.
 */
const PITCH = 1
const H = [188, 297, 406].map((h) => (h / 406) * 3)
const STAR_Y = (438.5 / 406) * 3
const STAR_X = 3 * PITCH
const CENTER = new THREE.Vector3(1.82, 2.0, 0)

const ease = (t) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3)

function Pillar({ index, height, introRef }) {
  const ref = useRef()
  useFrame(() => {
    const intro = ease((introRef.current - index * 0.12) / 0.7)
    const p = scrollState.hero
    if (!ref.current) return
    ref.current.scale.y = Math.max(intro, 0.001)
    // Pillars rise apart as the hero scrolls away — a literal "scale" transition.
    ref.current.position.y = p * (index + 1) * 0.45
  })
  return (
    <group ref={ref} position={[index * PITCH, 0, 0]}>
      <RoundedBox args={[0.36, height, 0.36]} radius={0.12} smoothness={4} position={[0, height / 2, 0]}>
        <meshStandardMaterial color={LOGO_BAR} metalness={1} roughness={0.24 + index * 0.06} envMapIntensity={1.1} />
      </RoundedBox>
    </group>
  )
}

function Star({ introRef }) {
  const ref = useRef()
  const geometry = useStarGeometry(0.8, 0.16)
  useFrame((state, dt) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    const intro = ease((introRef.current - 0.45) / 0.6)
    const p = scrollState.hero
    ref.current.scale.setScalar(Math.max(intro, 0.001))
    ref.current.rotation.z = (1 - intro) * -2
    ref.current.rotation.y += dt * (0.35 + p * 2)
    ref.current.position.y = STAR_Y + Math.sin(t * 1.1) * 0.08 + p * 1.8
  })
  return (
    <group ref={ref} position={[STAR_X, STAR_Y, 0]}>
      <mesh geometry={geometry}>
        <StarMaterial />
      </mesh>
      <pointLight color="#ef2929" intensity={5} distance={4} decay={2} position={[0, 0, 0.6]} />
    </group>
  )
}

/** Two thin rings of light orbiting the mark, tinted from the aurora palette. */
function Orbit() {
  const a = useRef()
  const b = useRef()
  useFrame((_, dt) => {
    if (a.current) a.current.rotation.z += dt * 0.05
    if (b.current) b.current.rotation.z -= dt * 0.03
  })
  return (
    <>
      <group rotation={[Math.PI / 2.3, 0.2, 0]} position={[CENTER.x, 1.6, 0]}>
        <mesh ref={a}>
          <torusGeometry args={[3.2, 0.008, 8, 180]} />
          <meshBasicMaterial color={AURORA.violet} transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      <group rotation={[Math.PI / 1.9, -0.35, 0.3]} position={[CENTER.x, 1.9, 0]}>
        <mesh ref={b}>
          <torusGeometry args={[3.9, 0.005, 8, 180]} />
          <meshBasicMaterial color={AURORA.mint} transparent opacity={0.28} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
    </>
  )
}

/** Soft disc of coloured light behind the mark: one textured quad, additive. */
let haloTexture
function getHaloTexture() {
  if (haloTexture) return haloTexture
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  g.addColorStop(0, 'rgba(155,133,255,0.55)')
  g.addColorStop(0.45, 'rgba(90,168,255,0.18)')
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  haloTexture = new THREE.CanvasTexture(c)
  return haloTexture
}

function Halo() {
  const ref = useRef()
  const map = useMemo(getHaloTexture, [])
  useFrame((state) => {
    if (ref.current) ref.current.material.opacity = 0.85 + Math.sin(state.clock.elapsedTime * 0.7) * 0.15
  })
  return (
    <mesh ref={ref} position={[CENTER.x, 1.9, -2.2]}>
      <planeGeometry args={[11, 11]} />
      <meshBasicMaterial map={map} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  )
}

/** A few small floating fragments around the structure. */
function Fragments({ count = 6 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        pos: [CENTER.x + Math.cos(i * 2.1) * (2.6 + (i % 2)), 0.6 + ((i * 1.37) % 3.4), Math.sin(i * 2.1) * 1.6 - 0.5],
        size: 0.09 + (i % 3) * 0.05,
        speed: 0.4 + (i % 4) * 0.15,
      })),
    [count],
  )
  const refs = useRef([])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    refs.current.forEach((m, i) => {
      if (!m) return
      m.rotation.x = t * items[i].speed
      m.rotation.y = t * items[i].speed * 0.7
      m.position.y = items[i].pos[1] + Math.sin(t * items[i].speed + i) * 0.15
    })
  })
  return items.map((it, i) => (
    <mesh key={i} ref={(m) => (refs.current[i] = m)} position={it.pos}>
      <octahedronGeometry args={[it.size, 0]} />
      <meshStandardMaterial color="#2a2840" metalness={1} roughness={0.15} envMapIntensity={1.6} />
    </mesh>
  ))
}

function Structure({ ready, reduced, mobile, lowPower, stacked }) {
  const root = useRef()
  const inner = useRef()
  const introRef = useRef(reduced ? 1 : 0)
  const { size, camera } = useThree()

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (ready && introRef.current < 1.4) introRef.current += dt * (reduced ? 10 : 0.55)
    const intro = ease(introRef.current)
    const p = scrollState.hero
    const motion = reduced ? 0 : 1

    // Placement from the settled camera frustum (distance 10.5).
    // Overlay layout: structure on the right. Stacked layout: the canvas is its own block,
    // so the structure is centred and scaled to fit both its width and height.
    const aspect = size.width / size.height
    const viewH = 2 * 10.5 * Math.tan(THREE.MathUtils.degToRad(17.5))
    const viewW = viewH * aspect
    const scale = stacked ? Math.min((viewW * 0.78) / 4.6, (viewH * 0.8) / 4.3) : Math.min(0.86, viewW / 12.5)
    const tx = stacked ? 0 : viewW * 0.235
    const ty = stacked ? -0.15 : -0.1
    root.current.scale.setScalar(scale)
    root.current.position.x = damp(root.current.position.x, tx, 4, dt)
    root.current.position.y = damp(root.current.position.y, ty + Math.sin(t * 0.6) * 0.1 * motion, 4, dt)

    // Slow sway + pointer parallax + intro spin + scroll tilt.
    const targetY = -0.4 + Math.sin(t * 0.18) * 0.25 * motion + pointer.x * 0.35 * motion - (1 - intro) * 1.4
    const targetX = 0.08 - pointer.y * 0.12 * motion + p * 0.55
    inner.current.rotation.y = damp(inner.current.rotation.y, targetY, 3, dt)
    inner.current.rotation.x = damp(inner.current.rotation.x, targetX, 3, dt)

    // Camera: intro dolly-in, scroll pull-back.
    const camZ = 10.5 + (1 - intro) * 5 + p * 3
    camera.position.z = damp(camera.position.z, camZ, 3, dt)
    camera.position.x = damp(camera.position.x, pointer.x * 0.4 * motion, 2, dt)
    camera.position.y = damp(camera.position.y, 0.4 + pointer.y * 0.25 * motion - p * 1.2, 2, dt)
    camera.lookAt(0, 0, 0)
  })

  return (
    <group ref={root}>
      <group ref={inner}>
        <group position={[-CENTER.x, -CENTER.y, 0]}>
          {H.map((h, i) => (
            <Pillar key={i} index={i} height={h} introRef={introRef} />
          ))}
          <Halo />
          <Star introRef={introRef} />
          {/* Matte plinth grounding the structure */}
          <RoundedBox args={[3.1, 0.08, 1.1]} radius={0.03} smoothness={2} position={[PITCH, -0.06, 0]}>
            <meshStandardMaterial color="#10111c" metalness={0.7} roughness={0.45} />
          </RoundedBox>
          <Orbit />
          {!mobile && <Fragments />}
        </group>
      </group>
      {!mobile && !lowPower && (
        <ContactShadows position={[0, -2.35, 0]} opacity={0.55} scale={12} blur={2.6} far={4} resolution={256} color="#000000" />
      )}
    </group>
  )
}

/** Signals the preloader once real frames (and their shaders) have been drawn. */
function ReadySignal() {
  const frames = useRef(0)
  useFrame(() => {
    if (++frames.current === 3) markHeroReady()
  })
  return null
}

export default function HeroScene({ ready, reduced, mobile, stacked, active }) {
  // Adaptive quality: if the device can't hold its frame rate, drop resolution and shadows.
  const [lowPower, setLowPower] = useState(false)
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={lowPower ? 1 : mobile ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [0, 0.4, 15], fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
      aria-hidden
    >
      <ReadySignal />
      <PerformanceMonitor onDecline={() => setLowPower(true)} flipflops={2} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 8, 6]} intensity={1.3} />
      <directionalLight position={[-6, 2, -4]} intensity={0.9} color={AURORA.violet} />
      <pointLight position={[5, -1, 3]} intensity={3} distance={12} color={AURORA.azure} />
      <pointLight position={[-4, -2, 2]} intensity={1.2} distance={10} color={AURORA.mint} />
      <StudioEnvironment />
      <Structure ready={ready} reduced={reduced} mobile={mobile} lowPower={lowPower} stacked={stacked} />
      <Particles
        count={mobile || lowPower ? 160 : 560}
        palette={[AURORA.violet, AURORA.azure, AURORA.mint, AURORA.rose, '#c9cbe0', '#c9cbe0']}
        size={0.04}
        spread={[18, 11, 10]}
        speed={reduced ? 0 : 0.012}
        opacity={0.75}
      />
      <Particles count={mobile ? 10 : 32} color="#ef2929" size={0.05} spread={[14, 9, 6]} speed={reduced ? 0 : -0.02} opacity={0.85} />
    </Canvas>
  )
}
