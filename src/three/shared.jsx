import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'

/* ------------------------------------------------------------------ */
/* Four-point star, proportions measured from the official mark:      */
/* outer radius 116px, inner vertices at (±30.5, ±31.5) → ratio ≈ 0.27 */
/* ------------------------------------------------------------------ */
export function useStarGeometry(radius = 1, depth = 0.2) {
  return useMemo(() => {
    const r = radius
    const k = 0.265 * r
    const s = new THREE.Shape()
    s.moveTo(0, r)
    s.lineTo(k, k)
    s.lineTo(r, 0)
    s.lineTo(k, -k)
    s.lineTo(0, -r)
    s.lineTo(-k, -k)
    s.lineTo(-r, 0)
    s.lineTo(-k, k)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelThickness: depth * 0.35,
      bevelSize: r * 0.03,
      bevelSegments: 3,
      curveSegments: 1,
    })
    g.center()
    g.computeVertexNormals()
    return g
  }, [radius, depth])
}

export const LOGO_BAR = '#dfe7e0'
export const LOGO_STAR = '#e0231c'

export function StarMaterial() {
  return (
    <meshPhysicalMaterial
      color={LOGO_STAR}
      metalness={0.25}
      roughness={0.28}
      clearcoat={1}
      clearcoatRoughness={0.12}
      emissive={LOGO_STAR}
      emissiveIntensity={0.18}
    />
  )
}

/** Aurora palette shared with the CSS tokens in index.css. */
export const AURORA = { violet: '#9b85ff', azure: '#5aa8ff', mint: '#43e6b5', rose: '#ff6aa8' }

/**
 * Local studio lighting — rendered once into an env map, no HDR download.
 * Coloured side panels give the metal logo bars aurora reflections while their
 * base colour stays the official one.
 */
export function StudioEnvironment({ accent = true }) {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={2} position={[0, 6, -6]} scale={[12, 4, 1]} />
      <Lightformer form="rect" color={AURORA.violet} intensity={2.2} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[14, 0.7, 1]} />
      <Lightformer form="rect" color={AURORA.azure} intensity={2.2} position={[6, 2, 1]} rotation-y={-Math.PI / 2} scale={[14, 0.7, 1]} />
      <Lightformer form="rect" intensity={0.8} position={[0, -4, 4]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      <Lightformer form="rect" color={AURORA.mint} intensity={1.4} position={[-3, -3, 5]} rotation-x={-Math.PI / 3} scale={[8, 0.4, 1]} />
      <Lightformer form="rect" color={AURORA.rose} intensity={1.2} position={[0, 2, -7]} scale={[6, 2, 1]} />
      {accent && <Lightformer form="ring" color="#ef2929" intensity={2} position={[4, 3, 5]} scale={2} />}
    </Environment>
  )
}

/* ------------------------------------------------------------------ */
/* Particles                                                           */
/* ------------------------------------------------------------------ */
let dotTexture
function getDotTexture() {
  if (dotTexture) return dotTexture
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.8)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  dotTexture = new THREE.CanvasTexture(c)
  return dotTexture
}

/** `palette` (array of colours) tints each particle; otherwise all use `color`. */
export function Particles({ count = 400, color = '#9a9a9a', palette, size = 0.035, spread = [16, 10, 10], speed = 0.012, opacity = 0.6 }) {
  const ref = useRef()
  const [positions, colors] = useMemo(() => {
    const p = new Float32Array(count * 3)
    const c = palette ? new Float32Array(count * 3) : null
    const tints = palette?.map((h) => new THREE.Color(h))
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * spread[0]
      p[i * 3 + 1] = (Math.random() - 0.5) * spread[1]
      p[i * 3 + 2] = (Math.random() - 0.5) * spread[2] - 2
      if (c) tints[i % tints.length].toArray(c, i * 3)
    }
    return [p, c]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, spread, palette?.join()])
  const map = useMemo(getDotTexture, [])

  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.rotation.y += dt * speed
    ref.current.rotation.x += dt * speed * 0.3
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        {colors && <bufferAttribute attach="attributes-color" args={[colors, 3]} />}
      </bufferGeometry>
      <pointsMaterial
        map={map}
        color={colors ? '#ffffff' : color}
        vertexColors={!!colors}
        blending={colors ? THREE.AdditiveBlending : THREE.NormalBlending}
        size={size}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
        alphaTest={0.01}
      />
    </points>
  )
}

/** Window-level pointer tracking so the scene reacts even with text layered above it. */
export const pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
}

export const damp = THREE.MathUtils.damp
