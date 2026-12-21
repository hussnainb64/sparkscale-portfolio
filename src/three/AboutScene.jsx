import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Edges, PresentationControls } from '@react-three/drei'
import * as THREE from 'three'
import { AURORA, LOGO_BAR, Particles, StarMaterial, StudioEnvironment, useStarGeometry } from './shared'

/*
 * "Behind the Scale": an exploded three-layer stack — Interface, Logic, Data —
 * the layers of every product, with the brand star orbiting them. Drag to rotate.
 */
function Plate({ y, children, index, reduced }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current || reduced) return
    const t = state.clock.elapsedTime
    // Layers breathe apart and together.
    ref.current.position.y = y + Math.sin(t * 0.8 + index * 0.6) * 0.08 + (index - 1) * Math.sin(t * 0.4) * 0.12
  })
  return (
    <group ref={ref} position={[0, y, 0]}>
      <mesh>
        <boxGeometry args={[2.6, 0.07, 1.7]} />
        <meshStandardMaterial color="#12131f" metalness={0.85} roughness={0.3} />
        <Edges color={AURORA.violet} threshold={20} transparent opacity={0.55} />
      </mesh>
      {children}
    </group>
  )
}

function InterfaceLayer() {
  // Floating panels — screens/components.
  return [
    [-0.75, 1.0, 0.75],
    [0.2, 0.7, 0.6],
    [0.85, 0.55, 0.42],
  ].map(([x, w, h], i) => (
    <mesh key={i} position={[x, h / 2 + 0.06, -0.15 + i * 0.12]}>
      <boxGeometry args={[w * 0.6, h, 0.03]} />
      <meshStandardMaterial color={LOGO_BAR} metalness={1} roughness={0.25} />
    </mesh>
  ))
}

function LogicLayer() {
  // A grid of modules — services and logic.
  const cells = []
  for (let x = 0; x < 4; x++)
    for (let z = 0; z < 2; z++)
      cells.push(
        <mesh key={`${x}-${z}`} position={[-0.9 + x * 0.6, 0.15, -0.3 + z * 0.6]}>
          <boxGeometry args={[0.26, 0.2 + ((x + z) % 3) * 0.08, 0.26]} />
          <meshStandardMaterial color={(x + z) % 3 === 0 ? LOGO_BAR : '#2a2a2a'} metalness={0.9} roughness={0.3} />
        </mesh>,
      )
  return cells
}

function DataLayer() {
  // Stacked discs — storage.
  return [-0.7, 0, 0.7].map((x, i) =>
    [0, 1, 2].map((k) => (
      <mesh key={`${i}-${k}`} position={[x, 0.1 + k * 0.11, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.07, 32]} />
        <meshStandardMaterial color={k === 2 ? LOGO_BAR : '#262626'} metalness={0.9} roughness={0.3} />
      </mesh>
    )),
  )
}

function OrbitingStar({ reduced }) {
  const ref = useRef()
  const geometry = useStarGeometry(0.3, 0.08)
  useFrame((state) => {
    if (!ref.current) return
    const t = reduced ? 1.2 : state.clock.elapsedTime * 0.5
    ref.current.position.set(Math.cos(t) * 2.1, 1.55 + Math.sin(t * 2) * 0.15, Math.sin(t) * 2.1)
    ref.current.rotation.y = t * 2
  })
  return (
    <mesh ref={ref} geometry={geometry}>
      <StarMaterial />
    </mesh>
  )
}

/** A thin spine of light connecting the layers. */
function Spine() {
  return (
    <mesh position={[1.15, 0, 0.7]}>
      <cylinderGeometry args={[0.008, 0.008, 2.6, 6]} />
      <meshBasicMaterial color={AURORA.mint} />
    </mesh>
  )
}

function Stack({ reduced }) {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current && !reduced) ref.current.rotation.y += dt * 0.12
  })
  return (
    <group ref={ref}>
      <Plate y={0.95} index={0} reduced={reduced}>
        <InterfaceLayer />
      </Plate>
      <Plate y={0} index={1} reduced={reduced}>
        <LogicLayer />
      </Plate>
      <Plate y={-0.95} index={2} reduced={reduced}>
        <DataLayer />
      </Plate>
      <Spine />
      <OrbitingStar reduced={reduced} />
    </group>
  )
}

export default function AboutScene({ active, reduced, mobile }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      camera={{ position: [4.2, 2.6, 5.2], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl, camera }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        camera.lookAt(0, 0.1, 0)
      }}
      aria-hidden
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} />
      <pointLight position={[-3, 1, 3]} intensity={3} distance={10} color={AURORA.violet} />
      <StudioEnvironment />
      <PresentationControls
        global={false}
        cursor
        snap
        speed={1.4}
        polar={[-0.3, 0.3]}
        azimuth={[-Math.PI / 2.5, Math.PI / 2.5]}
        config={{ mass: 1, tension: 170, friction: 26 }}
      >
        <Stack reduced={reduced} />
      </PresentationControls>
      <Particles count={mobile ? 60 : 160} palette={[AURORA.violet, AURORA.azure, AURORA.mint, '#c9cbe0']} spread={[9, 7, 7]} size={0.035} speed={reduced ? 0 : 0.01} opacity={0.5} />
    </Canvas>
  )
}
