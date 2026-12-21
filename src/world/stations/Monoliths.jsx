import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { services } from '../../data/site'
import { PALETTE, Glass, makeTextTexture } from '../materials'
import { journey } from '../journey'

/*
 * CAPABILITIES — each service is a slab of glass with its title suspended inside.
 * The slabs stand on an arc; scrolling through the section turns the arc so the
 * active service faces the camera and steps forward.
 */
const R = 6.5
const GAP = 0.62
const tints = [PALETTE.gold, PALETTE.champagne, PALETTE.pearl, PALETTE.ember, PALETTE.gold, PALETTE.champagne]

function wrap(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ')
  let line = ''
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, y)
      line = w
      y += lh
    } else line = test
  }
  ctx.fillText(line, x, y)
}

function Slab({ service, index, quality, stateRef }) {
  const ref = useRef()
  const inner = useRef()
  const tex = useMemo(
    () =>
      makeTextTexture(
        (ctx, w, h) => {
          const g = ctx.createLinearGradient(0, 0, w, h)
          g.addColorStop(0, 'rgba(255,255,255,0.10)')
          g.addColorStop(1, 'rgba(255,255,255,0.02)')
          ctx.fillStyle = g
          ctx.fillRect(0, 0, w, h)
          ctx.fillStyle = tints[index]
          ctx.font = '500 34px "JetBrains Mono", monospace'
          ctx.fillText(`0${index + 1}`, 40, 70)
          ctx.fillStyle = 'rgba(243,244,248,0.95)'
          ctx.font = '600 64px "Space Grotesk", Inter, sans-serif'
          wrap(ctx, service.title, 40, h - 190, w - 80, 70)
          ctx.fillStyle = 'rgba(243,244,248,0.35)'
          ctx.fillRect(40, h - 70, w - 80, 2)
        },
        512,
        820,
      ),
    [service, index],
  )
  useEffect(() => () => tex.dispose(), [tex])

  useFrame((state, dt) => {
    const d = Math.abs(stateRef.current - index)
    const near = Math.max(0, 1 - d)
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.position.z = THREE.MathUtils.damp(ref.current.position.z, near * 1.4, 5, dt)
    ref.current.position.y = Math.sin(t * 0.6 + index) * 0.12
    ref.current.rotation.y = Math.sin(t * 0.3 + index) * 0.05
    if (inner.current) inner.current.material.opacity = 0.35 + near * 0.65
  })

  const a = index * GAP
  return (
    <group position={[Math.sin(a) * R, 0, Math.cos(a) * R]} rotation={[0, a, 0]}>
      <group ref={ref}>
        <RoundedBox args={[2.2, 3.5, 0.42]} radius={0.12} smoothness={4}>
          <Glass quality={quality} />
        </RoundedBox>
        <mesh ref={inner} position={[0, 0, 0.01]}>
          <planeGeometry args={[1.86, 2.98]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
        </mesh>
        <mesh position={[0, -1.95, 0]}>
          <boxGeometry args={[1.4, 0.03, 0.03]} />
          <meshBasicMaterial color={tints[index]} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

export default function Monoliths({ quality, mobile, position }) {
  const arc = useRef()
  const stateRef = useRef(0)
  useFrame((_, dt) => {
    const target = THREE.MathUtils.clamp(journey.local[2] * services.length - 0.5, 0, services.length - 1)
    stateRef.current = journey.reduced ? Math.round(target) : THREE.MathUtils.damp(stateRef.current, target, 4, dt)
    if (arc.current) arc.current.rotation.y = -stateRef.current * GAP
  })
  return (
    <group position={position}>
      {/* The arc pivots about its centre, behind the front slab. */}
      <group ref={arc} position={[0, 0, -R]}>
        {services.map((s, i) => (
          <Slab key={s.title} service={s} index={i} quality={quality} stateRef={stateRef} />
        ))}
      </group>
      <Sparkles count={mobile ? 30 : 80} scale={[14, 7, 8]} size={3} speed={0.3} color={PALETTE.gold} />
    </group>
  )
}
