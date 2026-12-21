import { useCallback, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * React Three Fiber copies a `uniforms` prop into the material, so writing to the original
 * object every frame would never reach the GPU. Use this as the material's ref instead:
 * it hands the material our own object, so per-frame updates take effect.
 */
export const useUniformsRef = (uniforms) =>
  useCallback(
    (material) => {
      if (material) material.uniforms = uniforms
    },
    [uniforms],
  )

/** The 3D palette, shared with the CSS tokens: gold, light gold, warm white, red, and a hot spark for light. */
export const PALETTE = { gold: '#d4a857', champagne: '#f1dca8', pearl: '#f6ead0', ember: '#ff3b30', spark: '#ffd9a0' }

/* ------------------------------------------------------------------ */
/* Glass                                                               */
/* ------------------------------------------------------------------ */

/**
 * Glass. "high" is physically based reflection of the warm studio light, blended
 * additively over whatever is behind: it reads as clear glass, keeps real environment
 * reflections, and needs no extra transmission render pass. Every glass surface shares
 * this one configuration, so the GPU compiles a single program for all of them.
 * "low" is a single-pass fresnel shader for phones and weak GPUs.
 */
export function Glass({ quality = 'high', opacity = 1 }) {
  if (quality === 'high') {
    return (
      <meshPhysicalMaterial
        color="#000000"
        metalness={0}
        roughness={0.06}
        envMapIntensity={2.4 * opacity}
        specularIntensity={1}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    )
  }
  return <FresnelGlass tint="#ffffff" opacity={opacity} />
}

const fresnelVert = /* glsl */ `
  varying vec3 vN; varying vec3 vV; varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`
const fresnelFrag = /* glsl */ `
  uniform vec3 uTint; uniform float uTime; uniform float uOpacity;
  varying vec3 vN; varying vec3 vV; varying vec3 vW;
  vec3 iri(float t) { return mix(vec3(0.83, 0.62, 0.3), vec3(1.0, 0.93, 0.8), 0.5 + 0.5 * cos(6.28318 * t)); }
  void main() {
    float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
    vec3 film = iri(f * 1.4 + vW.y * 0.08 + uTime * 0.04);
    vec3 col = mix(uTint * 0.08, film, f) + f * 0.35;
    gl_FragColor = vec4(col, (0.12 + f * 0.75) * uOpacity);
  }
`
function FresnelGlass({ tint, opacity }) {
  const uniforms = useMemo(() => ({ uTint: { value: new THREE.Color(tint) }, uTime: { value: 0 }, uOpacity: { value: opacity } }), [tint, opacity])
  const ref = useUniformsRef(uniforms)
  useFrame((s) => (uniforms.uTime.value = s.clock.elapsedTime))
  return (
    <shaderMaterial
      ref={ref}
      vertexShader={fresnelVert}
      fragmentShader={fresnelFrag}
      transparent
      depthWrite={false}
      side={THREE.DoubleSide}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Volumetric light cone (additive, soft-edged)                        */
/* ------------------------------------------------------------------ */
export function LightCone({ color = PALETTE.pearl, intensity = 0.5, radius = 2.5, height = 10, ...rest }) {
  const uniforms = useMemo(() => ({ uColor: { value: new THREE.Color(color) }, uI: { value: intensity } }), [color, intensity])
  return (
    <mesh {...rest}>
      <cylinderGeometry args={[0.15, radius, height, 48, 1, true]} />
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        vertexShader={/* glsl */ `
          varying vec2 vUv; varying vec3 vN; varying vec3 vV;
          void main() {
            vUv = uv;
            vec4 w = modelMatrix * vec4(position, 1.0);
            vN = normalize(mat3(modelMatrix) * normal);
            vV = normalize(cameraPosition - w.xyz);
            gl_Position = projectionMatrix * viewMatrix * w;
          }`}
        fragmentShader={/* glsl */ `
          uniform vec3 uColor; uniform float uI;
          varying vec2 vUv; varying vec3 vN; varying vec3 vV;
          void main() {
            float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.0);
            float fall = pow(vUv.y, 1.6);
            gl_FragColor = vec4(uColor * edge * fall * uI, 1.0);
          }`}
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* Light filaments: curved strands with light travelling outward       */
/* ------------------------------------------------------------------ */
export function Filaments({ count = 120, inner = 1.2, outer = [4, 9], segments = 28, color = PALETTE.spark, burstRef, seed = 1, ...rest }) {
  const geometry = useMemo(() => {
    let r = seed * 9301
    const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280)
    const pos = []
    const u = []
    const phase = []
    const v = new THREE.Vector3()
    for (let i = 0; i < count; i++) {
      const dir = new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, (rand() * 2 - 1) * 0.6).normalize()
      const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 0, 1)).normalize()
      const len = outer[0] + rand() * (outer[1] - outer[0])
      const bend = (rand() - 0.5) * len * 0.6
      const a = dir.clone().multiplyScalar(inner)
      const c = dir.clone().multiplyScalar(len)
      const b = dir.clone().multiplyScalar((inner + len) / 2).addScaledVector(side, bend)
      const curve = new THREE.QuadraticBezierCurve3(a, b, c)
      const p0 = rand()
      for (let k = 0; k < segments; k++) {
        for (const t of [k / segments, (k + 1) / segments]) {
          curve.getPoint(t, v)
          pos.push(v.x, v.y, v.z)
          u.push(t)
          phase.push(p0)
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('aU', new THREE.Float32BufferAttribute(u, 1))
    g.setAttribute('aPhase', new THREE.Float32BufferAttribute(phase, 1))
    return g
  }, [count, inner, outer, segments, seed])
  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uBurst: { value: 1 } }), [color])
  const matRef = useUniformsRef(uniforms)
  useFrame((s) => {
    uniforms.uTime.value = s.clock.elapsedTime
    if (burstRef) uniforms.uBurst.value = burstRef.current
  })
  return (
    <lineSegments geometry={geometry} {...rest}>
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={/* glsl */ `
          attribute float aU; attribute float aPhase;
          varying float vU; varying float vPhase;
          void main() { vU = aU; vPhase = aPhase; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={/* glsl */ `
          uniform float uTime; uniform vec3 uColor; uniform float uBurst;
          varying float vU; varying float vPhase;
          void main() {
            float head = fract(uTime * 0.18 + vPhase);
            float streak = smoothstep(head - 0.35, head, vU) * step(vU, head);
            float base = 0.02 + uBurst * 0.5 * (1.0 - vU);
            float a = (streak * 0.55 + base) * (1.0 - smoothstep(0.7, 1.0, vU));
            gl_FragColor = vec4(uColor * a, 1.0);
          }`}
      />
    </lineSegments>
  )
}

/* ------------------------------------------------------------------ */
/* Dust: a box of particles that wraps around the camera, so the whole */
/* journey has drifting depth for the price of one small draw call.    */
/* ------------------------------------------------------------------ */
export function Dust({ count = 2400, box = 40, size = 26 }) {
  const geometry = useMemo(() => {
    const p = new Float32Array(count * 3)
    const c = new Float32Array(count * 3)
    const palette = [PALETTE.gold, PALETTE.champagne, PALETTE.pearl, PALETTE.ember, '#eae3d6', '#eae3d6', '#eae3d6'].map((h) => new THREE.Color(h))
    for (let i = 0; i < count; i++) {
      p[i * 3] = Math.random() * box
      p[i * 3 + 1] = Math.random() * box
      p[i * 3 + 2] = Math.random() * box
      palette[i % palette.length].toArray(c, i * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(p, 3))
    g.setAttribute('color', new THREE.BufferAttribute(c, 3))
    return g
  }, [count, box])
  useEffect(() => () => geometry.dispose(), [geometry])
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uBox: { value: box }, uSize: { value: size } }), [box, size])
  const matRef = useUniformsRef(uniforms)
  useFrame((s) => (uniforms.uTime.value = s.clock.elapsedTime))
  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
        vertexShader={/* glsl */ `
          uniform float uTime; uniform float uBox; uniform float uSize;
          varying vec3 vC; varying float vA;
          void main() {
            vec3 p = position + vec3(sin(uTime * 0.1 + position.y) * 0.6, uTime * 0.25, cos(uTime * 0.08 + position.x) * 0.6);
            // wrap into a box centred on the camera
            p = mod(p - cameraPosition + uBox * 0.5, uBox) - uBox * 0.5 + cameraPosition;
            vec4 mv = viewMatrix * vec4(p, 1.0);
            float d = -mv.z;
            vA = smoothstep(uBox * 0.5, uBox * 0.15, d) * smoothstep(0.5, 2.5, d);
            vC = color;
            gl_PointSize = uSize / d;
            gl_Position = projectionMatrix * mv;
          }`}
        fragmentShader={/* glsl */ `
          varying vec3 vC; varying float vA;
          void main() {
            float r = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, r);
            gl_FragColor = vec4(vC * a * vA * 0.9, 1.0);
          }`}
      />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/* Canvas textures for text that lives inside the 3D scene             */
/* ------------------------------------------------------------------ */
export function makeTextTexture(draw, w = 512, h = 512) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  draw(ctx, w, h)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}
