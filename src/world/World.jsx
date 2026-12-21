import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { journey } from './journey'
import { PALETTE, Dust } from './materials'
import Origin from './stations/Origin'
import Chamber from './stations/Chamber'
import Monoliths from './stations/Monoliths'
import Screens, { CLUSTER, SHOWCASE } from './stations/Screens'
import TechWall from './stations/TechWall'
import Pillars from './stations/Pillars'
import { STEP_DOWN, detectTier } from './tier'

/*
 * One continuous world behind the whole page. Each section of the site is a station
 * in it; scrolling flies the camera from one to the next. Stations far from the
 * camera are hidden, so only the one or two in view cost anything to draw.
 */
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const P = {
  home: V(0, 0, 0),
  about: V(0, -3, -70),
  services: V(45, 5, -130),
  projects: V(-15, 2, -195),
  skills: V(35, -4, -265),
  philosophy: V(0, 0, -330),
  contact: V(0, 0, -395),
}

// Atmosphere per station: background/fog colour and the key light's tint.
const ATMOS = [
  ['#0a0806', PALETTE.gold],
  ['#070605', PALETTE.champagne],
  ['#0a0806', PALETTE.gold],
  ['#0d0706', PALETTE.ember],
  ['#080706', PALETTE.pearl],
  ['#0c0706', PALETTE.ember],
  ['#0a0806', PALETTE.gold],
].map(([bg, key]) => [new THREE.Color(bg), new THREE.Color(key)])

const UP = V(0, 1, 0)
const TAN = Math.tan(THREE.MathUtils.degToRad(20)) // half of the 40° fov

/**
 * Frame a focus point: far enough back that `radius` fits, offset sideways so the
 * object sits beside the copy on wide screens, or above it on tall ones.
 */
function frame(focus, radius, dir, aspect, wide, side = 0.36, out = { pos: V(0, 0, 0), target: V(0, 0, 0) }) {
  const fitH = radius / (TAN * 0.82)
  const fitW = radius / (TAN * aspect * (wide ? 0.5 : 0.86))
  const d = Math.max(fitH, fitW)
  const right = new THREE.Vector3().crossVectors(UP, dir).normalize()
  const halfW = d * TAN * aspect
  const halfH = d * TAN
  out.target.copy(focus)
  if (wide) out.target.addScaledVector(right, -halfW * side)
  else out.target.addScaledVector(UP, -halfH * 0.32)
  out.pos.copy(out.target).addScaledVector(dir, d)
  return out
}

const D = {
  front: V(0, 0.06, 1).normalize(),
  high: V(0, 0.16, 1).normalize(),
  left: V(-0.25, 0.1, 1).normalize(),
  right: V(0.3, 0.12, 1).normalize(),
}

function pose(i, aspect, wide, out) {
  const l = journey.local[i]
  switch (i) {
    case 0:
      return frame(P.home, 3.3 * (1 + l * 0.25), D.front, aspect, wide, 0.34, out)
    case 1:
      return frame(V(0, 2.4, 0).add(P.about), 7.4 - l * 1.2, D.front, aspect, wide, 0.3, out)
    case 2:
      // Focus a little above the slabs so they sit lower, clear of the section heading.
      return frame(V(0, 0.5, 0).add(P.services), 3.6, D.front, aspect, wide, 0.36, out)
    case 3: {
      // Glide from one project's cluster to the next as its chapter scrolls by.
      const n = SHOWCASE.length
      const k = THREE.MathUtils.clamp(l * n - 0.5, 0, n - 1)
      const k0 = Math.floor(k)
      const f = k - k0
      const w = f * f * (3 - 2 * f)
      const focus = CLUSTER(k0).lerp(CLUSTER(Math.min(k0 + 1, n - 1)), w).add(P.projects)
      return frame(focus, 3.5, D.left, aspect, wide, 0.4, out)
    }
    case 4:
      return frame(V(0, 2, 0).add(P.skills), 6.8, D.front, aspect, wide, 0.32, out)
    case 5:
      return frame(V(0, 0.6, 0).add(P.philosophy), 4.6, D.right, aspect, wide, 0.34, out)
    default:
      return frame(P.contact, 4.4, D.front, aspect, wide, 0, out)
  }
}

function Rig() {
  const { camera, size, scene } = useThree()
  const a = useMemo(() => ({ pos: V(0, 0, 0), target: V(0, 0, 0) }), [])
  const b = useMemo(() => ({ pos: V(0, 0, 0), target: V(0, 0, 0) }), [])
  const pos = useMemo(() => V(0, 0, 0), [])
  const target = useMemo(() => V(0, 0, 0), [])
  const look = useRef(null)
  const intro = useRef(0)

  useFrame((state, dt) => {
    const aspect = size.width / size.height
    const wide = size.width >= 1024 && aspect >= 1.1
    const s = THREE.MathUtils.clamp(journey.s, 0, 6)
    const i = Math.min(Math.floor(s), 5)
    const f = s - i
    pose(i, aspect, wide, a)
    pose(i + 1, aspect, wide, b)
    pos.lerpVectors(a.pos, b.pos, f)
    target.lerpVectors(a.target, b.target, f)
    // A swooping arc between stations instead of a straight line.
    pos.y += Math.sin(Math.PI * f) * 5

    const motion = journey.reduced ? 0 : 1
    const t = state.clock.elapsedTime
    intro.current = journey.reduced ? journey.intro : THREE.MathUtils.damp(intro.current, journey.intro, 1.1, dt)
    const dirToCam = pos.clone().sub(target).normalize()
    pos.addScaledVector(dirToCam, (1 - intro.current) * 7)
    pos.x += (journey.pointer.x * 0.45 + Math.sin(t * 0.2) * 0.15) * motion
    pos.y += (journey.pointer.y * 0.3 + Math.cos(t * 0.17) * 0.1) * motion

    const k = journey.reduced ? 1 : 1 - Math.exp(-6 * dt)
    if (!look.current) {
      camera.position.copy(pos)
      look.current = target.clone()
    }
    camera.position.lerp(pos, k)
    look.current.lerp(target, k)
    camera.lookAt(look.current)

    // Atmosphere follows the journey.
    const c0 = ATMOS[i]
    const c1 = ATMOS[i + 1]
    const { background: bg, fog } = state.scene
    bg.copy(c0[0]).lerp(c1[0], f)
    fog.color.copy(bg)
    state.scene.userData.key?.color.copy(c0[1]).lerp(c1[1], f)
  })
  return null
}

function Lights() {
  const key = useRef()
  const { scene } = useThree()
  useEffect(() => {
    scene.userData.key = key.current
  }, [scene])
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[6, 10, 8]} intensity={1.1} />
      <directionalLight ref={key} position={[-8, 3, -4]} intensity={1.4} color={PALETTE.gold} />
    </>
  )
}

/**
 * Studio light rendered once into an environment map: the source of every reflection.
 * Built synchronously before shaders are precompiled, so materials compile once,
 * already knowing they have an environment map.
 */
function buildStudio(gl) {
  const env = new THREE.Scene()
  const panel = (color, intensity, pos, rot, scale, ring = false) => {
    const m = new THREE.Mesh(
      ring ? new THREE.RingGeometry(0.42, 0.5, 64) : new THREE.PlaneGeometry(),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide, toneMapped: false }),
    )
    m.position.set(...pos)
    m.rotation.set(...rot)
    m.scale.set(...scale)
    env.add(m)
  }
  panel('#ffffff', 2.2, [0, 7, -6], [0, 0, 0], [14, 4, 1])
  panel(PALETTE.gold, 3, [-7, 1, 0], [0, Math.PI / 2, 0], [16, 1.2, 1])
  panel(PALETTE.champagne, 3, [7, 2, 1], [0, -Math.PI / 2, 0], [16, 1.2, 1])
  panel(PALETTE.pearl, 1.6, [0, -5, 4], [-Math.PI / 2, 0, 0], [8, 1.2, 1])
  panel(PALETTE.ember, 2, [4, 3, 6], [0, 0, 0], [5, 5, 1], true)
  panel('#ffffff', 1.2, [0, 1, 8], [0, Math.PI, 0], [10, 2, 1])
  const pmrem = new THREE.PMREMGenerator(gl)
  const rt = pmrem.fromScene(env, 0, 0.1, 50)
  env.traverse((o) => {
    o.geometry?.dispose()
    o.material?.dispose()
  })
  pmrem.dispose()
  return rt
}

/** Bloom through three's own composer: no extra dependency. Takes over rendering while mounted. */
function Bloom({ strength = 0.7, samples = 0 }) {
  const { gl, scene, camera, size } = useThree()
  const composer = useMemo(() => {
    const c = new EffectComposer(gl)
    const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), strength, 0.55, 0.86)
    const output = new OutputPass()
    c.addPass(new RenderPass(scene, camera))
    c.addPass(bloom)
    c.addPass(output)
    // Hand the pass materials and the scene's real render target to Precompile.
    scene.userData.sceneTarget = c.renderTarget1
    scene.userData.postMaterials = [
      bloom.materialHighPassFilter,
      ...bloom.separableBlurMaterials,
      bloom.compositeMaterial,
      bloom.blendMaterial,
      output.material,
      c.copyPass?.material,
    ].filter(Boolean)
    return c
  }, [gl, scene, camera, strength, samples])
  useEffect(() => {
    composer.setPixelRatio(gl.getPixelRatio())
    composer.setSize(size.width, size.height)
  }, [composer, gl, size])
  useEffect(() => () => composer.dispose(), [composer])
  useFrame(() => composer.render(), 1)
  return null
}

/**
 * Compiles every station's shaders up front, in parallel and off the main thread
 * (KHR_parallel_shader_compile), while the canvas is paused behind the preloader.
 * Without this each station would stall the page the first time it came into view.
 */
function Precompile({ onDone }) {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    let live = true
    const studio = buildStudio(gl)
    scene.environment = studio.texture
    // Fog and background must exist before compiling: fog changes every shader.
    scene.fog = new THREE.FogExp2('#0a0806', 0.022)
    scene.background = new THREE.Color('#0a0806')
    const hidden = []
    scene.traverse((o) => {
      if (o.userData.station && !o.visible) {
        o.visible = true
        hidden.push(o)
      }
    })
    const finish = () => live && onDone()
    // Post-processing passes compile their own shaders on first use: include them too.
    const post = new THREE.Scene()
    const quad = new THREE.PlaneGeometry()
    ;(scene.userData.postMaterials ?? []).forEach((m) => post.add(new THREE.Mesh(quad, m)))
    // Compile for the target the scene is really drawn into: with bloom that's an
    // offscreen buffer, which needs different shader variants than the screen.
    const target = scene.userData.sceneTarget ?? null
    const prev = gl.getRenderTarget()
    gl.setRenderTarget(target)
    const jobs = [gl.compileAsync(scene, camera), gl.compileAsync(post, camera)]
    gl.setRenderTarget(prev)
    Promise.all(jobs)
      .then(finish, finish)
      .finally(() => quad.dispose())
    hidden.forEach((o) => (o.visible = false))
    return () => {
      live = false
      scene.environment = null
      scene.fog = null
      scene.background = null
      studio.dispose()
    }
  }, [gl, scene, camera, onDone])
  return null
}

/** Shows a station only while the journey is near it. */
function Station({ index, children, extra = [] }) {
  const ref = useRef()
  useFrame(() => {
    if (!ref.current) return
    const s = journey.s
    ref.current.visible = [index, ...extra].some((k) => Math.abs(s - k) < 0.98)
  })
  return (
    <group ref={ref} userData={{ station: true }} visible={index === 0}>
      {children}
    </group>
  )
}

export default function World({ mobile }) {
  const [tier, setTier] = useState(() => detectTier(mobile))
  const [compiled, setCompiled] = useState(false)
  const [warm, setWarm] = useState(false)
  const done = useCallback(() => setCompiled(true), [])
  useEffect(() => {
    if (!compiled) return
    const t = setTimeout(() => setWarm(true), 4000)
    return () => clearTimeout(t)
  }, [compiled])
  const low = tier === 'low'
  // Glass: real transmission unless on the low tier. Mirror floors: high tier only.
  const quality = low ? 'low' : 'high'
  const mirror = tier === 'high'
  useEffect(() => {
    document.documentElement.dataset.tier = tier
  }, [tier])
  return (
    <Canvas
      frameloop={compiled ? 'always' : 'never'}
      className="!fixed inset-0"
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
      dpr={tier === 'high' ? [1, 1.5] : [1, 1.25]}
      camera={{ fov: 40, near: 0.1, far: 140, position: [0, 0, 20] }}
      gl={{ antialias: !low, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        // Checking shader errors forces the page to wait for the GPU driver to finish
        // compiling. Keep it for development only.
        gl.debug.checkShaderErrors = import.meta.env.DEV
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
      }}
      aria-hidden
    >
      <Precompile onDone={done} />
      {warm && <PerformanceMonitor onDecline={() => setTier((t) => STEP_DOWN[t])} flipflops={2} />}
      <Lights />
      <Rig />
      <Dust count={low ? 900 : 2600} />

      <Station index={0}>
        <Origin quality={quality} mobile={mobile} signalReady />
      </Station>
      <Station index={1}>
        <Chamber quality={quality} mirror={mirror} mobile={mobile} position={P.about} />
      </Station>
      <Station index={2}>
        <Monoliths quality={quality} mobile={mobile} position={P.services} />
      </Station>
      <Station index={3}>
        <Screens quality={quality} mobile={mobile} position={P.projects} />
      </Station>
      <Station index={4}>
        <TechWall mobile={mobile} position={P.skills} />
      </Station>
      <Station index={5}>
        <Pillars quality={quality} mirror={mirror} position={P.philosophy} />
      </Station>
      <Station index={6}>
        <Origin quality={quality} mobile={mobile} position={P.contact.toArray()} />
      </Station>

      {!low && <Bloom samples={tier === 'high' ? 4 : 2} />}
    </Canvas>
  )
}
