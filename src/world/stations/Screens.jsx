import { useEffect, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { projects } from '../../data/site'
import { PALETTE, Glass } from '../materials'
import { journey } from '../journey'

/*
 * SELECTED WORKS — each project is a cluster of its real screenshots on floating
 * panels. The front panel follows the screen tab chosen in the page; the panels
 * behind show the next screens of the same product.
 */
/** Projects that have screenshots to show (the order the camera visits them). */
export const SHOWCASE = projects.filter((p) => p.screens?.length)
export const CLUSTER = (k) => new THREE.Vector3(k * 15, (k % 2) * 1.2, -k * 10)
const bursts = [PALETTE.gold, PALETTE.pearl, PALETTE.ember]

const cache = new Map()
const loader = new THREE.TextureLoader()
function loadTexture(src) {
  if (!cache.has(src)) {
    cache.set(
      src,
      new Promise((resolve) =>
        loader.load(
          src,
          (t) => {
            t.colorSpace = THREE.SRGBColorSpace
            t.anisotropy = 8
            resolve(t)
          },
          undefined,
          () => resolve(null),
        ),
      ),
    )
  }
  return cache.get(src)
}

function Panel({ src, width, aspect, quality, position, rotation, opacity = 1, frame = true, pulseRef }) {
  const [tex, setTex] = useState(null)
  const mat = useRef()
  const group = useRef()
  useEffect(() => {
    let live = true
    if (src) loadTexture(src).then((t) => live && setTex(t))
    return () => (live = false)
  }, [src])
  useFrame((_, dt) => {
    if (mat.current) mat.current.opacity = THREE.MathUtils.damp(mat.current.opacity, tex ? opacity : 0, 6, dt)
    if (group.current && pulseRef) group.current.scale.setScalar(1 + pulseRef.current * 0.03)
  })
  const h = width / aspect
  return (
    <group ref={group} position={position} rotation={rotation}>
      {frame && (
        <RoundedBox args={[width + 0.36, h + 0.36, 0.16]} radius={0.12} smoothness={4} position={[0, 0, -0.1]}>
          <Glass quality={quality} />
        </RoundedBox>
      )}
      <mesh>
        <planeGeometry args={[width, h]} />
        {/* Kept just under the bloom threshold so screenshots stay readable instead of glowing */}
        <meshBasicMaterial ref={mat} map={tex} color="#e2e2e2" transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Cluster({ project, k, quality, mobile, started, panels }) {
  const n = project.screens.length
  const [active, setActive] = useState(0)
  const pulse = useRef(0)
  const float = useRef()
  useFrame((state, dt) => {
    const i = journey.screens[project.id] ?? 0
    if (i !== active) {
      setActive(i)
      pulse.current = 1
    }
    pulse.current = THREE.MathUtils.damp(pulse.current, 0, 5, dt)
    if (float.current) {
      const t = state.clock.elapsedTime
      float.current.position.y = Math.sin(t * 0.5 + k) * 0.12
      float.current.rotation.y = -0.12 + Math.sin(t * 0.3 + k) * 0.04 + journey.pointer.x * 0.05
      float.current.rotation.x = journey.pointer.y * -0.03
    }
  })
  const [w, h] = project.screenSize ?? [1096, 569]
  const aspect = w / h
  const src = (i) => (started ? project.screens[(active + i) % n].src : null)
  const c = CLUSTER(k)
  return (
    <group position={c}>
      <group ref={float} visible={panels}>
        <Panel src={src(0)} width={6.2} aspect={aspect} quality={quality} position={[0, 0, 0]} pulseRef={pulse} />
        {!mobile && (
          <>
            <Panel src={src(1)} width={3.6} aspect={aspect} quality={quality} position={[3.4, 2.7, -3.6]} rotation={[0, -0.3, 0.02]} opacity={0.75} />
            <Panel src={src(2)} width={3.2} aspect={aspect} quality={quality} position={[4.6, -2.3, -2.8]} rotation={[0, -0.45, -0.02]} opacity={0.7} />
          </>
        )}
      </group>
      <Sparkles count={mobile ? 40 : 120} scale={[12, 7, 6]} position={[0, 0, -2]} size={4} speed={0.4} color={bursts[k % bursts.length]} />
      <Sparkles count={mobile ? 20 : 60} scale={[10, 6, 5]} position={[0, 0, -3]} size={6} speed={0.25} color={PALETTE.spark} opacity={0.6} />
    </group>
  )
}

export default function Screens({ quality, mobile, position }) {
  // On narrow or portrait screens the page shows its own framed gallery, so the floating
  // panels would only sit behind the copy: keep just the light there.
  const { size } = useThree()
  const wide = size.width >= 1024 && size.width / size.height >= 1.1
  // Screenshots load only once the journey approaches this station.
  const [started, setStarted] = useState(false)
  useFrame(() => {
    if (!started && journey.s > 1.6) setStarted(true)
  })
  return (
    <group position={position}>
      {SHOWCASE.map((p, k) => (
        <Cluster key={p.id} project={p} k={k} quality={quality} mobile={mobile} started={started && wide} panels={wide} />
      ))}
    </group>
  )
}
