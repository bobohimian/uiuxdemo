export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{
        padding: '60px 48px 48px',
        borderTop: '1px solid rgba(240,236,228,0.06)',
        position: 'relative',
      }}
    >
      {/* Top row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '60px',
          flexWrap: 'wrap',
          gap: '40px',
        }}
      >
        {/* Brand */}
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '-0.5px',
              color: '#f0ece4',
              marginBottom: '12px',
            }}
          >
            AXIOM
          </div>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '13px',
              color: 'rgba(240,236,228,0.3)',
              lineHeight: 1.6,
              maxWidth: '240px',
            }}
          >
            A creative studio building work that exists at the intersection of art and technology.
          </p>
        </div>

        {/* Navigation columns */}
        <div style={{ display: 'flex', gap: '80px', flexWrap: 'wrap' }}>
          {[
            {
              heading: 'Studio',
              links: ['Work', 'About', 'Process', 'Journal'],
            },
            {
              heading: 'Services',
              links: ['Brand Identity', 'Digital Experience', 'Motion & Film', 'Creative Technology'],
            },
            {
              heading: 'Connect',
              links: ['Instagram', 'LinkedIn', 'Twitter', 'Dribbble'],
            },
          ].map((col) => (
            <div key={col.heading}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '9px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: 'rgba(240,236,228,0.25)',
                  marginBottom: '16px',
                }}
              >
                {col.heading}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: '13px',
                        color: 'rgba(240,236,228,0.45)',
                        textDecoration: 'none',
                        cursor: 'none',
                        transition: 'color 200ms',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#f0ece4' }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(240,236,228,0.45)' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Divider with gradient */}
      <div
        style={{
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(240,236,228,0.08) 50%, transparent 100%)',
          marginBottom: '32px',
        }}
      />

      {/* Bottom row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            letterSpacing: '1px',
            color: 'rgba(240,236,228,0.2)',
          }}
        >
          © {year} Axiom Studio Ltd. All rights reserved.
        </span>

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.5px',
                color: 'rgba(240,236,228,0.2)',
                textDecoration: 'none',
                cursor: 'none',
                transition: 'color 200ms',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(240,236,228,0.5)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(240,236,228,0.2)' }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer { padding: 48px 24px; }
        }
      `}</style>
    </footer>
  )
}
