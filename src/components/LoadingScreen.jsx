import { useEffect, useRef, useState } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const duration = 1800
    const start = performance.now()

    const update = (now) => {
      const elapsed = now - start
      const p = Math.min(elapsed / duration, 1)
      // ease out
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))

      if (p < 1) {
        requestAnimationFrame(update)
      } else {
        setTimeout(() => {
          setExiting(true)
          setTimeout(onComplete, 700)
        }, 200)
      }
    }
    requestAnimationFrame(update)
  }, [onComplete])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#050505',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(1.02)' : 'scale(1)',
        transition: 'opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 700ms cubic-bezier(0.16,1,0.3,1)',
        pointerEvents: exiting ? 'none' : 'all',
      }}
      aria-hidden="true"
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '48px',
          fontWeight: 900,
          letterSpacing: '-2px',
          color: '#f0ece4',
          marginBottom: '48px',
          animation: 'fadeIn 500ms ease both',
        }}
      >
        AXIOM
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: '200px',
          height: '1px',
          background: 'rgba(240,236,228,0.1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            background: '#c8a96e',
            width: `${progress}%`,
            transition: 'width 50ms linear',
          }}
        />
      </div>

      {/* Percentage */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          letterSpacing: '1.5px',
          color: 'rgba(240,236,228,0.3)',
          marginTop: '16px',
        }}
      >
        {String(progress).padStart(3, '0')}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
