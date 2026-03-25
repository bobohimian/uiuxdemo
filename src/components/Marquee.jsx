const serviceItems = ['Brand Identity', 'Digital Experience', 'Motion Design', 'Creative Technology', 'Art Direction', 'Interactive Installations', 'Editorial Design', 'Visual Systems']

const awardsItems = ['Awwwards Site of the Day', 'FWA Cutting Edge', 'CSS Design Awards', 'Cannes Lions Shortlist', 'D&AD Pencil', 'Webby Award', 'Communication Arts', 'The One Show']

export default function Marquee({ variant = 'services' }) {
  const items = variant === 'awards' ? awardsItems : serviceItems
  const direction = variant === 'awards' ? 'reverse' : 'normal'
  const animName = variant === 'awards' ? 'marqueeScrollReverse' : 'marqueeScroll'
  const duration = variant === 'awards' ? '35s' : '30s'

  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid rgba(240,236,228,0.06)',
        borderBottom: '1px solid rgba(240,236,228,0.06)',
        padding: '18px 0',
        background: variant === 'awards' ? 'transparent' : 'rgba(200,169,110,0.03)',
        position: 'relative',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `${animName} ${duration} linear infinite`,
        }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: variant === 'awards' ? "'Playfair Display', serif" : "'Space Grotesk', sans-serif",
              fontSize: variant === 'awards' ? '11px' : '12px',
              fontWeight: variant === 'awards' ? 400 : 300,
              fontStyle: variant === 'awards' ? 'italic' : 'normal',
              letterSpacing: variant === 'awards' ? '1px' : '2px',
              textTransform: variant === 'awards' ? 'none' : 'uppercase',
              color: variant === 'awards' ? 'rgba(200,169,110,0.35)' : 'rgba(240,236,228,0.25)',
              padding: '0 28px',
              display: 'flex',
              alignItems: 'center',
              gap: '28px',
              whiteSpace: 'nowrap',
            }}
          >
            {item}
            <span
              style={{
                width: variant === 'awards' ? '3px' : '4px',
                height: variant === 'awards' ? '3px' : '4px',
                background: variant === 'awards' ? 'rgba(200,169,110,0.3)' : 'rgba(200,169,110,0.4)',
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
        @keyframes marqueeScrollReverse {
          from { transform: translateX(-33.333%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}
