import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useStarGeometry, LOGO_BAR, LOGO_STAR } from '../../three/shared'
import { AURORA, Filaments, Glass, LightCone } from '../materials'
import { journey } from '../journey'
import { markHeroReady } from '../../lib/ready'

/*
 * ORIGIN — the SparkScale mark, built at monument scale from the official proportions
 * (bar heights 188/297/406 on a 145px pitch, star one pitch right of the tallest bar),
 * held inside a ring of refractive, iridescent glass. Light filaments burst outward on
 * arrival. Used for the hero, and again as the destination of the journey (contact).
 */
const PITCH = 0.62
const BAR_H = [188, 297, 406].map((h) => (h / 406) * 2.2)
const STAR_Y = (438.5 / 406) * 2.2
const MARK_CX = PITCH * 1.5 // visual centre of bars + star
const MARK_CY = 1.15

function Mark({ quality, introRef }) {
  const star = useRef()
  const bars = useRef([])
  const starGeo = useStarGeometry(0.5, 0.18)
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const intro = introRef.current
    bars.current.forEach((b, i) => {
      if (!b) return
      const k = THREE.MathUtils.clamp((intro - i * 0.12) / 0.6, 0, 1)
      const e = 1 - Math.pow(1 - k, 3)
      b.scale.y = Math.max(e, 0.001)
    })
    if (star.current) {
      const k = THREE.MathUtils.clamp((intro - 0.4) / 0.6, 0, 1)
      star.current.scale.setScalar(Math.max(1 - Math.pow(1 - k, 3), 0.001))
      star.current.rotation.y += dt * 0.6
      star.current.position.y = STAR_Y + Math.sin(t * 1.2) * 0.05
    }
  })
  return (
    <group position={[-MARK_CX, -MARK_CY, 0]}>
      {BAR_H.map((h, i) => (
        <group key={i} ref={(el) => (bars.current[i] = el)} position={[i * PITCH, 0, 0]}>
          <RoundedBox args={[0.22, h, 0.22]} radius={0.1} smoothness={4} position={[0, h / 2, 0]}>
            <meshStandardMaterial color={LOGO_BAR} metalness={1} roughness={0.12 + i * 0.04} envMapIntensity={1.4} />
          </RoundedBox>
        </group>
      ))}
      <group ref={star} position={[3 * PITCH, STAR_Y, 0]}>
        <mesh geometry={starGeo}>
          <meshStandardMaterial color={LOGO_STAR} emissive={LOGO_STAR} emissiveIntensity={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  )
}

/** Thick refractive ring with a thin inner rim of light. */
function Ring({ quality, introRef }) {
  const ref = useRef()
  const rim = useRef()
  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const intro = introRef.current
    if (!ref.current) return
    const e = 1 - Math.pow(1 - THREE.MathUtils.clamp(intro / 0.9, 0, 1), 3)
    ref.current.scale.setScalar(0.55 + e * 0.45)
    ref.current.rotation.z = (1 - e) * -1.6 + Math.sin(t * 0.2) * 0.05
    ref.current.rotation.y = Math.sin(t * 0.25) * 0.18 + journey.pointer.x * 0.15
    ref.current.rotation.x = Math.cos(t * 0.21) * 0.08 - journey.pointer.y * 0.1
    if (rim.current) rim.current.rotation.z -= dt * 0.25
  })
  return (
    <group ref={ref}>
      <mesh>
        <torusGeometry args={[2.55, 0.34, quality === 'high' ? 64 : 32, quality === 'high' ? 160 : 96]} />
        {quality === 'high' ? (
          // Iridescent chrome: a thin film over polished metal catches every colour of the studio.
          <meshPhysicalMaterial
            color="#e6e9ff"
            metalness={1}
            roughness={0.1}
            iridescence={1}
            iridescenceIOR={1.7}
            iridescenceThicknessMinimum={200}
            iridescenceThicknessMaximum={900}
            envMapIntensity={1.8}
          />
        ) : (
          <Glass quality={quality} />
        )}
      </mesh>
      {/* Thin rim of light riding inside the glass */}
      <mesh ref={rim}>
        <torusGeometry args={[2.22, 0.012, 8, 220, Math.PI * 1.25]} />
        <meshBasicMaterial color={AURORA.azure} toneMapped={false} />
      </mesh>
    </group>
  )
}

/** Soft disc of coloured light behind the composition. */
function Halo({ color = AURORA.violet, size = 12, position = [0, 0, -3] }) {
  const map = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const ctx = c.getContext('2d')
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    g.addColorStop(0, 'rgba(255,255,255,0.55)')
    g.addColorStop(0.4, 'rgba(255,255,255,0.14)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 256, 256)
    return new THREE.CanvasTexture(c)
  }, [])
  return (
    <mesh position={position}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={map} color={color} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

export default function Origin({ quality = 'high', mobile, signalReady = false, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const introRef = useRef(0)
  const burst = useRef(1)
  const frames = useRef(0)
  useFrame((_, dt) => {
    if (signalReady && ++frames.current === 4) markHeroReady()
    const target = journey.intro
    introRef.current = journey.reduced ? target : Math.min(target, introRef.current + dt * 0.55)
    // The filaments flare on arrival, then settle to a slow pulse.
    burst.current = THREE.MathUtils.damp(burst.current, introRef.current < 0.98 ? 1 : 0.06, 1.4, dt)
  })
  return (
    <group position={position} rotation={rotation}>
      <Halo color={AURORA.violet} size={13} position={[0, 0, -4]} />
      <Halo color={AURORA.mint} size={9} position={[3.5, -2.5, -5]} />
      <Ring quality={quality} introRef={introRef} />
      <Mark quality={quality} introRef={introRef} />
      <Filaments count={mobile ? 36 : 80} burstRef={burst} outer={[3.6, 6.2]} inner={2.9} />
      <LightCone color={AURORA.mint} intensity={0.35} radius={3} height={12} position={[-3, 5.5, -2]} rotation={[0, 0, 0.35]} />
      <LightCone color={AURORA.violet} intensity={0.3} radius={2.6} height={12} position={[4, 6, -3]} rotation={[0, 0, -0.4]} />
      <Sparkles count={mobile ? 30 : 70} scale={[10, 7, 5]} size={2.5} speed={0.25} color={AURORA.gold} opacity={0.8} />
    </group>
  )
}
