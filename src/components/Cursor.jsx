import { useEffect, useRef } from 'react'

/** Desktop-only cursor: a precise dot plus a lagging ring that grows over interactive elements. */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('has-cursor')
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }
    const ringPos = { ...pos }
    let hover = false
    let accent = false
    let visible = false
    let raf

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      if (!visible) {
        visible = true
        ringPos.x = pos.x
        ringPos.y = pos.y
        dot.current.style.opacity = ring.current.style.opacity = '1'
      }
      const t = e.target.closest?.('a, button, [role="button"], input, textarea, label, [data-cursor]')
      const isField = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')
      hover = !!t && !isField
      accent = !!t?.closest?.('[data-cursor="accent"]')
      ring.current.style.opacity = isField ? '0' : '1'
    }
    const onLeave = () => {
      visible = false
      dot.current.style.opacity = ring.current.style.opacity = '0'
    }
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18
      ringPos.y += (pos.y - ringPos.y) * 0.18
      dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      const s = hover ? 1.9 : 1
      ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${s})`
      ring.current.style.borderColor = accent ? '#b4a6ff' : hover ? 'rgba(243,244,248,0.9)' : 'rgba(243,244,248,0.45)'
      ring.current.style.backgroundColor = accent ? 'rgba(155,133,255,0.16)' : 'transparent'
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <div ref={dot} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-bone opacity-0" />
      <div
        ref={ring}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border opacity-0 backdrop-blur-[2px] transition-[background-color,border-color,opacity] duration-300"
      />
    </div>
  )
}
