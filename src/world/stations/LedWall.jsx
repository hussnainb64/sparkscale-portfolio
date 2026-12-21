import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { technologies } from '../../data/site'
import { brandIcons, genericGlyph } from '../../data/techIcons'
import { AURORA } from '../materials'
import { journey, notify } from '../journey'

/*
 * THE STACK — a curved wall of light-emitting dots. It renders the technology you
 * point at in the list (icon in its brand colour, plus its name), and cycles through
 * the whole stack on its own otherwise. Each change wipes across the wall.
 */
const CYCLE = 2.4

function lum(hex) {
  const n = parseInt(hex, 16)
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
}

/** Rasterise a technology into the wall's dot grid: one RGB triple per dot. */
function rasterise(tech, cols, rows, ctx) {
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, cols, rows)
  const si = brandIcons[tech.icon]
  const icon = rows * 0.62
  const iy = (rows - icon) / 2
  const ix = Math.round(cols * 0.08)
  const color = si && lum(si.hex) > 0.32 ? `#${si.hex}` : '#f3f4f8'
  if (si) {
    ctx.save()
    ctx.translate(ix, iy)
    ctx.scale(icon / 24, icon / 24)
    ctx.fillStyle = color
    ctx.fill(new Path2D(si.path))
    ctx.restore()
  } else {
    ctx.fillStyle = AURORA.violet
    ctx.font = `700 ${Math.round(icon * 0.55)}px "Space Grotesk", Inter, sans-serif`
    ctx.textBaseline = 'middle'
    ctx.fillText(genericGlyph[tech.icon] ?? '•', ix, rows / 2)
  }
  ctx.fillStyle = '#f3f4f8'
  ctx.textBaseline = 'middle'
  let size = Math.round(rows * 0.36)
  ctx.font = `700 ${size}px "Space Grotesk", Inter, sans-serif`
  const tx = ix + icon + cols * 0.06
  const maxW = cols - tx - cols * 0.04
  while (ctx.measureText(tech.name).width > maxW && size > 8) {
    size -= 1
    ctx.font = `700 ${size}px "Space Grotesk", Inter, sans-serif`
  }
  ctx.fillText(tech.name, tx, rows / 2 + 1)
  const data = ctx.getImageData(0, 0, cols, rows).data
  const out = new Float32Array(cols * rows * 3)
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const si4 = ((rows - 1 - y) * cols + x) * 4 // flip: canvas y down, wall y up
      const o = (y * cols + x) * 3
      out[o] = data[si4] / 255
      out[o + 1] = data[si4 + 1] / 255
      out[o + 2] = data[si4 + 2] / 255
    }
  return out
}

export default function LedWall({ mobile, position }) {
  const cols = mobile ? 84 : 128
  const rows = mobile ? 30 : 44
  const ctx = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = cols
    c.height = rows
    return c.getContext('2d', { willReadFrequently: true })
  }, [cols, rows])

  const geometry = useMemo(() => {
    const R = 15
    const span = 1.05
    const H = 6.2
    const pos = new Float32Array(cols * rows * 3)
    const grid = new Float32Array(cols * rows * 2)
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x
        const th = (x / (cols - 1) - 0.5) * span
        pos[i * 3] = Math.sin(th) * R
        pos[i * 3 + 1] = (y / (rows - 1) - 0.5) * H
        pos[i * 3 + 2] = (1 - Math.cos(th)) * R // curves toward the viewer
        grid[i * 2] = x / (cols - 1)
        grid[i * 2 + 1] = y / (rows - 1)
      }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aGrid', new THREE.BufferAttribute(grid, 2))
    g.setAttribute('aFrom', new THREE.BufferAttribute(new Float32Array(cols * rows * 3), 3))
    g.setAttribute('aTo', new THREE.BufferAttribute(new Float32Array(cols * rows * 3), 3))
    return g
  }, [cols, rows])
  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMix: { value: 1 }, uSize: { value: mobile ? 34 : 30 } }), [mobile])
  const shown = useRef(null)
  const clock = useRef(0)

  const show = (tech) => {
    if (!tech || shown.current === tech.name) return
    const from = geometry.getAttribute('aFrom')
    const to = geometry.getAttribute('aTo')
    // Freeze the current blend as the new starting image.
    const m = uniforms.uMix.value
    for (let i = 0; i < from.array.length; i++) from.array[i] = from.array[i] * (1 - m) + to.array[i] * m
    to.array.set(rasterise(tech, cols, rows, ctx))
    from.needsUpdate = to.needsUpdate = true
    uniforms.uMix.value = 0
    shown.current = tech.name
  }

  useFrame((state, dt) => {
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uMix.value = Math.min(1, uniforms.uMix.value + dt * (journey.reduced ? 100 : 1.6))
    const near = Math.abs(journey.s - 4) < 1
    if (!near && shown.current) return
    const hovered = journey.tech && technologies.find((t) => t.name === journey.tech)
    if (hovered) {
      clock.current = 0
      show(hovered)
    } else {
      clock.current += dt
      if (!shown.current || clock.current > CYCLE) {
        clock.current = 0
        journey.techAuto = (journey.techAuto + (shown.current ? 1 : 0)) % technologies.length
        show(technologies[journey.techAuto])
        notify()
      }
    }
  })

  return (
    <group position={position}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          uniforms={uniforms}
          transparent
          depthWrite={false}
          vertexShader={/* glsl */ `
            attribute vec2 aGrid; attribute vec3 aFrom; attribute vec3 aTo;
            uniform float uTime; uniform float uMix; uniform float uSize;
            varying vec3 vC;
            void main() {
              // wipe from left to right with a soft edge
              float w = smoothstep(aGrid.x - 0.15, aGrid.x, uMix * 1.15);
              vec3 c = mix(aFrom, aTo, w);
              float lit = max(c.r, max(c.g, c.b));
              float shimmer = 0.85 + 0.15 * sin(uTime * 2.0 + aGrid.x * 30.0 + aGrid.y * 12.0);
              vec3 base = vec3(0.05, 0.055, 0.09) + 0.03 * vec3(0.6, 0.5, 1.0) * sin(uTime * 0.7 + aGrid.x * 8.0);
              vC = base + c * 0.95 * shimmer;
              vec4 mv = modelViewMatrix * vec4(position, 1.0);
              gl_PointSize = uSize * (0.8 + lit * 0.4) / -mv.z * 10.0;
              gl_Position = projectionMatrix * mv;
            }`}
          fragmentShader={/* glsl */ `
            varying vec3 vC;
            void main() {
              float d = length(gl_PointCoord - 0.5);
              float a = smoothstep(0.5, 0.25, d);
              gl_FragColor = vec4(vC, a);
            }`}
        />
      </points>
      <Sparkles count={mobile ? 20 : 60} scale={[22, 8, 6]} position={[0, 0, 4]} size={3} speed={0.3} color={AURORA.azure} />
    </group>
  )
}
