import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshReflectorMaterial, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useStarGeometry, LOGO_STAR } from '../../three/shared'
import { PALETTE, Filaments, Glass, LightCone } from '../materials'
import { journey } from '../journey'

/*
 * PRINCIPLES — three principles, three bars of the SparkScale mark. Each glass pillar
 * ignites as its principle scrolls in; when all three are lit the star joins them.
 */
const H = [188, 297, 406].map((h) => (h / 406) * 6.4)
const PITCH = 1.9
const tints = [PALETTE.gold, PALETTE.pearl, PALETTE.ember]

function Pillar({ i, quality }) {
  const core = useRef()
  const light = useRef(0)
  useFrame((state, dt) => {
    const step = journey.local[5] * 3
    const on = step > i + 0.15 ? 1 : 0
    light.current = journey.reduced ? on : THREE.MathUtils.damp(light.current, on, 3, dt)
    if (core.current) {
      const flicker = 0.92 + Math.sin(state.clock.elapsedTime * 3 + i) * 0.08
      core.current.material.emissiveIntensity = 0.15 + light.current * 3.2 * flicker
      core.current.scale.y = 0.2 + light.current * 0.8
    }
  })
  const h = H[i]
  return (
    <group position={[i * PITCH, 0, 0]}>
      <RoundedBox args={[0.9, h, 0.9]} radius={0.4} smoothness={6} position={[0, h / 2, 0]}>
        <Glass quality={quality} />
      </RoundedBox>
      <mesh ref={core} position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.12, 0.12, h - 0.4, 16]} />
        <meshStandardMaterial color="#ffffff" emissive={tints[i]} emissiveIntensity={0.2} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Star() {
  const ref = useRef()
  const geo = useStarGeometry(1.1, 0.3)
  const burst = useRef(0)
  useFrame((state, dt) => {
    const done = journey.local[5] > 0.9 ? 1 : 0
    burst.current = journey.reduced ? done : THREE.MathUtils.damp(burst.current, done, 2.5, dt)
    if (!ref.current) return
    ref.current.scale.setScalar(Math.max(burst.current, 0.001))
    ref.current.rotation.y = state.clock.elapsedTime * 0.5
    ref.current.rotation.z = (1 - burst.current) * -2
  })
  return (
    <group position={[3 * PITCH, ((438.5 / 406) * 6.4), 0]}>
      <group ref={ref}>
        <mesh geometry={geo}>
          <meshStandardMaterial color={LOGO_STAR} emissive={LOGO_STAR} emissiveIntensity={1.4} roughness={0.2} />
        </mesh>
      </group>
      <Filaments count={70} inner={1.2} outer={[2.5, 6]} burstRef={burst} seed={7} color={PALETTE.spark} />
    </group>
  )
}

export default function Pillars({ quality, mirror, position }) {
  return (
    <group position={position}>
      <group position={[-PITCH * 1.5, -3, 0]}>
        {[0, 1, 2].map((i) => (
          <Pillar key={i} i={i} quality={quality} />
        ))}
        <Star />
        <LightCone color={PALETTE.gold} intensity={0.35} radius={5} height={16} position={[PITCH, 9, -1]} rotation={[Math.PI, 0, 0]} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PITCH, 0, 0]}>
          <circleGeometry args={[140, 64]} />
          {mirror ? (
            <MeshReflectorMaterial blur={[200, 60]} resolution={512} mixBlur={1} mixStrength={14} roughness={0.85} depthScale={1} color="#0f0d0b" metalness={0.6} />
          ) : (
            <meshStandardMaterial color="#0e0c0a" metalness={0.8} roughness={0.35} />
          )}
        </mesh>
      </group>
    </group>
  )
}
