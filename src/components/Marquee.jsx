import { useRef } from 'react'

const items = ['Brand Identity', 'Digital Experience', 'Motion Design', 'Creative Technology', 'Art Direction', 'Interactive Installations', 'Editorial Design', 'Visual Systems']

export default function Marquee() {
  const trackRef = useRef(null)

  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid rgba(240,236,228,0.06)',
        borderBottom: '1px solid rgba(240,236,228,0.06)',
        padding: '20px 0',
        background: 'rgba(200,169,110,0.03)',
        position: 'relative',
      }}
      aria-hidden="true"
    >
      <div
        ref={trackRef}
        style={{
          display: 'flex',
          width: 'max-content',
          animation: 'marqueeScroll 30s linear infinite',
        }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '12px',
              fontWeight: 300,
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: 'rgba(240,236,228,0.25)',
              padding: '0 32px',
              display: 'flex',
              alignItems: 'center',
              gap: '32px',
              whiteSpace: 'nowrap',
            }}
          >
            {item}
            <span
              style={{
                width: '4px',
                height: '4px',
                background: 'rgba(200,169,110,0.4)',
                borderRadius: '50%',
                display: 'inline-block',
              }}
            />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  )
}
