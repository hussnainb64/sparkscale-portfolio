import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { technologies } from '../../data/site'
import { brandIcons, genericGlyph } from '../../data/techIcons'
import { AURORA, useUniformsRef } from '../materials'
import { journey, notify } from '../journey'

/*
 * THE STACK — a curved glass display. It shows the technology you point at in the list
 * (its icon in brand colour, plus its name), and cycles through the whole stack on its
 * own otherwise. Content is drawn crisply at high resolution; each change wipes across.
 */
const CYCLE = 2.4
const R = 15
const SPAN = 1.05
const H = 6.2
const TEX_W = 2048
const TEX_H = Math.round((TEX_W * H) / (R * SPAN))
const FONT = '"Space Grotesk", Inter, sans-serif'

function lum(hex) {
  const n = parseInt(hex, 16)
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
}

/**
 * Draw a technology into one half of the shared canvas (slot 0 = top, 1 = bottom):
 * icon on the left, name beside it.
 */
function draw(ctx, tech, slot) {
  const w = TEX_W
  const h = TEX_H
  ctx.save()
  ctx.translate(0, slot * h)
  ctx.clearRect(0, 0, w, h)
  const si = brandIcons[tech.icon]
  const icon = h * 0.42
  const ix = w * 0.1
  const iy = (h - icon) / 2
  const color = si && lum(si.hex) > 0.32 ? `#${si.hex}` : '#f3f4f8'
  ctx.save()
  ctx.shadowColor = color
  ctx.shadowBlur = 40
  if (si) {
    ctx.translate(ix, iy)
    ctx.scale(icon / 24, icon / 24)
    ctx.fillStyle = color
    ctx.fill(new Path2D(si.path))
  } else {
    ctx.fillStyle = AURORA.violet
    ctx.font = `600 ${Math.round(icon * 0.5)}px ${FONT}`
    ctx.textBaseline = 'middle'
    ctx.fillText(genericGlyph[tech.icon] ?? '•', ix, h / 2)
  }
  ctx.restore()

  const tx = ix + icon + w * 0.06
  const maxW = w - tx - w * 0.08
  let size = Math.round(h * 0.26)
  ctx.font = `600 ${size}px ${FONT}`
  while (ctx.measureText(tech.name).width > maxW && size > 20) {
    size -= 4
    ctx.font = `600 ${size}px ${FONT}`
  }
  ctx.fillStyle = '#f3f4f8'
  ctx.textBaseline = 'middle'
  ctx.shadowColor = 'rgba(155,133,255,0.5)'
  ctx.shadowBlur = 30
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${-size * 0.03}px`
  ctx.fillText(tech.name, tx, h / 2)
  ctx.restore()
}

/**
 * Both layers (the one on screen and the one wiping in) live in a single canvas, one
 * above the other, so the shader samples one texture. Two samplers swapping roles
 * could leave stale texture bindings on some GPUs.
 */
function makeSurface() {
  const c = document.createElement('canvas')
  c.width = TEX_W
  c.height = TEX_H * 2
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.generateMipmaps = false
  tex.minFilter = THREE.LinearFilter
  return { ctx: c.getContext('2d'), tex }
}

export default function TechWall({ mobile, position }) {
  const surface = useMemo(makeSurface, [])
  useEffect(() => () => surface.tex.dispose(), [surface])

  // Concave toward the viewer: an arc of a cylinder whose axis sits in front of it.
  const geometry = useMemo(() => {
    const g = new THREE.CylinderGeometry(R, R, H, 96, 1, true, Math.PI - SPAN / 2, SPAN)
    g.translate(0, 0, R)
    return g
  }, [])
  useEffect(() => () => geometry.dispose(), [geometry])

  const uniforms = useMemo(
    () => ({
      uTex: { value: surface.tex },
      uTo: { value: 1 }, // which slot is wiping in
      uMix: { value: 1 },
      uTime: { value: 0 },
      uAspect: { value: (R * SPAN) / H },
      uRim: { value: new THREE.Color(AURORA.violet) },
    }),
    [surface],
  )

  const matRef = useUniformsRef(uniforms)
  const front = useRef(1) // index of the layer currently fully shown (uB after a wipe)
  const shown = useRef(null)
  const clock = useRef(0)

  const show = (tech) => {
    if (!tech || shown.current === tech.name) return
    // Whatever is mostly visible stays as the starting image; the new one is drawn into the other layer.
    const cur = uniforms.uMix.value > 0.5 ? front.current : 1 - front.current
    const next = 1 - cur
    draw(surface.ctx, tech, next)
    surface.tex.needsUpdate = true
    uniforms.uTo.value = next
    uniforms.uMix.value = 0
    front.current = next
    shown.current = tech.name
  }

  // Redraw once the heading font is ready, so the name never renders in a fallback face.
  useEffect(() => {
    let live = true
    document.fonts?.load(`600 100px ${FONT}`).then(() => {
      if (!live || !shown.current) return
      const t = technologies.find((x) => x.name === shown.current)
      draw(surface.ctx, t, front.current)
      surface.tex.needsUpdate = true
    })
    return () => (live = false)
  }, [surface])

  useFrame((state, dt) => {
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uMix.value = Math.min(1, uniforms.uMix.value + dt * (journey.reduced ? 100 : 1.8))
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
      <mesh geometry={geometry}>
        <shaderMaterial
          ref={matRef}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          vertexShader={/* glsl */ `
            varying vec2 vUv;
            void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
          fragmentShader={/* glsl */ `
            uniform sampler2D uTex;
            uniform float uTo; uniform float uMix; uniform float uTime; uniform float uAspect; uniform vec3 uRim;
            varying vec2 vUv;
            void main() {
              // Seen from inside the arc, so flip u to read left to right.
              vec2 uv = vec2(1.0 - vUv.x, vUv.y);
              // Slot 0 is the top half of the canvas, slot 1 the bottom half.
              float y = clamp(uv.y, 0.002, 0.998) * 0.5;
              vec4 l0 = texture2D(uTex, vec2(uv.x, 0.5 + y));
              vec4 l1 = texture2D(uTex, vec2(uv.x, y));
              vec4 a = uTo > 0.5 ? l0 : l1; // from
              vec4 b = uTo > 0.5 ? l1 : l0; // to
              float w = smoothstep(uv.x - 0.12, uv.x, uMix * 1.12);
              vec4 c = mix(a, b, w);
              // Dark glass with a soft vertical falloff and a slow sheen.
              // (Linear values: they brighten a lot on the way to the screen.)
              vec3 glass = vec3(0.004, 0.005, 0.011) + vec3(0.012, 0.01, 0.03) * (1.0 - uv.y);
              float sheen = smoothstep(0.08, 0.0, abs(uv.x - fract(uTime * 0.05) * 1.6 + 0.3)) * 0.02;
              // Thin luminous rim.
              float d = min(min(uv.x, 1.0 - uv.x) * uAspect, min(uv.y, 1.0 - uv.y));
              float rim = smoothstep(0.02, 0.0, d);
              vec3 col = glass + sheen + c.rgb * c.a * 0.9 + uRim * rim * 0.7;
              gl_FragColor = vec4(col, 0.72 + c.a * 0.25 + rim * 0.2);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`}
        />
      </mesh>
      <Sparkles count={mobile ? 20 : 60} scale={[22, 8, 6]} position={[0, 0, 4]} size={3} speed={0.3} color={AURORA.azure} />
    </group>
  )
}
