/**
 * Picks how much the 3D world draws, from the GPU the browser reports.
 *
 *   high — discrete GPUs and Apple silicon: glass, reflective floors, bloom.
 *   mid  — integrated laptop GPUs: glass and bloom, glossy floors instead of mirrors.
 *   low  — phones, tablets, software renderers: lightweight glass shader, no bloom.
 *
 * The runtime PerformanceMonitor can still step down a tier if frames drop.
 */
import { gpuName } from '../components/SceneBoundary'

export function detectTier(mobile) {
  // Manual override for testing: ?tier=high|mid|low
  const forced = new URLSearchParams(location.search).get('tier')
  if (['high', 'mid', 'low'].includes(forced)) return forced
  if (mobile) return 'low'
  try {
    const name = gpuName
    if (/swiftshader|llvmpipe|basic render|software/i.test(name)) return 'low'
    if (/apple m\d|nvidia|geforce|quadro|rtx|radeon (rx|pro)|\bamd\b/i.test(name)) return 'high'
    if (/intel|iris|uhd|mali|adreno|powervr|apple gpu|radeon\(tm\) graphics|vega/i.test(name)) return 'mid'
    return 'mid'
  } catch {
    return 'mid'
  }
}

export const STEP_DOWN = { high: 'mid', mid: 'low', low: 'low' }
