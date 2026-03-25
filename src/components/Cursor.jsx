import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ringEl = ringRef.current
    if (!dot || !ringEl) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }

    const onEnterLink = () => {
      dot.classList.add('cursor--hover')
      ringEl.classList.add('cursor-ring--hover')
    }
    const onLeaveLink = () => {
      dot.classList.remove('cursor--hover')
      ringEl.classList.remove('cursor-ring--hover')
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.1)
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.1)
      ringEl.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`
      rafRef.current = requestAnimationFrame(animate)
    }
    animate()

    document.addEventListener('mousemove', onMove)

    const addListeners = () => {
      document.querySelectorAll('a, button, [role="button"], [data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', onEnterLink)
        el.addEventListener('mouseleave', onLeaveLink)
      })
    }
    addListeners()
    const observer = new MutationObserver(addListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <style>{`
        .cursor, .cursor-ring {
          position: fixed;
          top: 0; left: 0;
          pointer-events: none;
          z-index: 99999;
          border-radius: 50%;
          will-change: transform;
        }
        .cursor {
          width: 6px; height: 6px;
          background: #c8a96e;
          margin-top: -3px; margin-left: -3px;
          transition: width 200ms, height 200ms, background 200ms;
          mix-blend-mode: difference;
        }
        .cursor-ring {
          width: 32px; height: 32px;
          border: 1px solid rgba(200,169,110,0.5);
          margin-top: -16px; margin-left: -16px;
          transition: width 300ms, height 300ms, border-color 300ms, opacity 300ms;
          mix-blend-mode: difference;
        }
        .cursor--hover { width: 10px; height: 10px; margin-top: -5px; margin-left: -5px; background: #fff; }
        .cursor-ring--hover { width: 48px; height: 48px; margin-top: -24px; margin-left: -24px; border-color: rgba(255,255,255,0.4); }
        @media (pointer: coarse) { .cursor, .cursor-ring { display: none; } }
      `}</style>
    </>
  )
}
