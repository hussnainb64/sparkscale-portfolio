import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { PALETTE, LightCone, useUniformsRef } from '../materials'
import { journey } from '../journey'

/*
 * THE ENGINE — "Behind the Scale". A circular machine: a canopy of stacked rings,
 * struts and hanging cables around a portal of swirling particles, over a reflective
 * floor. The portal is the three layers of a product (interface, logic, data) turning
 * as one; it speeds up as you scroll through the section.
 */

function Portal({ count }) {
  const geometry = useMemo(() => {
    const a = new Float32Array(count * 3) // angle around ring, angle around tube, radial jitter
    for (let i = 0; i < count; i++) {
      a[i * 3] = Math.random() * Math.PI * 2
      a[i * 3 + 1] = Math.random() * Math.PI * 2
      a[i * 3 + 2] = Math.pow(Math.random(), 0.6)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(a, 3))
    return g
  }, [count])
  useEffect(() => () => geometry.dispose(), [geometry])
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uSpin: { value: 0 } }), [])
  const matRef = useUniformsRef(uniforms)
  const spin = useRef(0)
  useFrame((s, dt) => {
    uniforms.uTime.value = s.clock.elapsedTime
    spin.current += dt * (0.25 + journey.local[1] * 0.9) * (journey.reduced ? 0 : 1)
    uniforms.uSpin.value = spin.current
  })
  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={/* glsl */ `
          attribute vec3 aSeed; uniform float uTime; uniform float uSpin;
          varying float vA; varying float vHot;
          void main() {
            float R = 2.3; float r = 0.8 * aSeed.z;
            float u = aSeed.x + uSpin * (0.6 + aSeed.z * 0.4);
            float v = aSeed.y + uSpin * 2.5;
            vec3 p = vec3((R + r * cos(v)) * cos(u), (R + r * cos(v)) * sin(u), r * sin(v));
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vHot = 1.0 - aSeed.z;
            vA = 0.35 + 0.65 * fract(aSeed.x * 7.13 + uTime * 0.2);
            gl_PointSize = (14.0 + vHot * 22.0) / -mv.z;
            gl_Position = projectionMatrix * mv;
          }`}
        fragmentShader={/* glsl */ `
          varying float vA; varying float vHot;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float a = smoothstep(0.5, 0.0, d) * vA;
            vec3 col = mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.96, 0.88), vHot) * 1.25;
            gl_FragColor = vec4(col * a, 1.0);
          }`}
      />
    </points>
  )
}

function Cables({ count = 10 }) {
  const geometry = useMemo(() => {
    const geos = []
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.1
      const start = new THREE.Vector3(Math.cos(a) * 4.6, 5.2, Math.sin(a) * 4.6)
      const reach = 5.6 + (i % 3) * 0.8
      const end = new THREE.Vector3(Math.cos(a) * reach, 6.4 + (i % 2), Math.sin(a) * reach)
      const mid = start.clone().lerp(end, 0.5)
      mid.y -= 1.1 + (i % 4) * 0.35
      const curve = new THREE.CatmullRomCurve3([start, mid, end])
      geos.push(new THREE.TubeGeometry(curve, 24, 0.025, 5, false))
    }
    return geos
  }, [count])
  useEffect(() => () => geometry.forEach((g) => g.dispose()), [geometry])
  return geometry.map((g, i) => (
    <mesh key={i} geometry={g}>
      <meshStandardMaterial color="#cfd6e6" metalness={0.9} roughness={0.25} />
    </mesh>
  ))
}

function Canopy() {
  const ref = useRef()
  useFrame((_, dt) => {
    if (ref.current && !journey.reduced) ref.current.rotation.y += dt * 0.04
  })
  const struts = useMemo(() => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2), [])
  return (
    <group ref={ref}>
      {[
        [5.2, 5.4, 0.18],
        [4.8, 5.9, 0.12],
        [5.6, 6.3, 0.08],
      ].map(([r, y, t], i) => (
        <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, t, 12, 96]} />
          <meshStandardMaterial color="#d9dfec" metalness={1} roughness={0.18} envMapIntensity={1.3} />
        </mesh>
      ))}
      <mesh position={[0, 6.1, 0]}>
        <cylinderGeometry args={[4.6, 4.6, 0.25, 64]} />
        <meshStandardMaterial color="#1d1a17" metalness={0.9} roughness={0.35} />
      </mesh>
      {struts.map((a, i) => (
        <mesh key={i} position={[Math.cos(a) * 3.8, 2.6, Math.sin(a) * 3.8]}>
          <cylinderGeometry args={[0.04, 0.04, 6.2, 6]} />
          <meshStandardMaterial color="#dfe5f0" metalness={1} roughness={0.2} />
        </mesh>
      ))}
      <Cables />
    </group>
  )
}

/** Dark monoliths framing the chamber. */
function Monoliths() {
  return [
    [-9, 3.5, -3, 2, 9, 2],
    [9.5, 3, -4, 2.4, 8, 2],
    [-13, 2.5, -9, 3, 7, 2.5],
    [13, 4, -10, 3, 10, 3],
  ].map(([x, y, z, w, h, d], i) => (
    <mesh key={i} position={[x, y, z]}>
      <boxGeometry args={[w, h, d]} />
      <meshStandardMaterial color="#14110e" metalness={0.7} roughness={0.4} />
    </mesh>
  ))
}

export default function Chamber({ mirror, mobile, position }) {
  return (
    <group position={position}>
      <Canopy />
      <group position={[0, 2.3, 0]}>
        <Portal count={mobile ? 2500 : 7000} />
      </group>
      <Monoliths />
      <LightCone color={PALETTE.pearl} intensity={0.25} radius={3} height={14} position={[-7, 6, -2]} rotation={[0, 0, 0.5]} />
      {/* Floor: real reflections on capable devices, a dark metal plane elsewhere. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]}>
        <circleGeometry args={[140, 64]} />
        {mirror ? (
          <MeshReflectorMaterial
            blur={[300, 80]}
            resolution={512}
            mixBlur={1}
            mixStrength={18}
            roughness={0.9}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#100e0c"
            metalness={0.6}
          />
        ) : (
          <meshStandardMaterial color="#0e0c0a" metalness={0.8} roughness={0.35} />
        )}
      </mesh>
    </group>
  )
}
