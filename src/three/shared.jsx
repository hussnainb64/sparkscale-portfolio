import { useMemo } from 'react'
import * as THREE from 'three'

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
