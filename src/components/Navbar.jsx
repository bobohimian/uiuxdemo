import { useEffect, useRef, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Work', 'Studio', 'Process', 'Contact']

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
          height: '72px',
          transition: 'background 400ms cubic-bezier(0.16,1,0.3,1), border-color 400ms',
          background: scrolled ? 'rgba(5,5,5,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'rgba(240,236,228,0.08)' : 'transparent'}`,
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '22px',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            color: '#f0ece4',
            textDecoration: 'none',
            cursor: 'none',
          }}
        >
          AXIOM
        </a>

        {/* Desktop links */}
        <ul
          style={{
            display: 'flex',
            listStyle: 'none',
            gap: '40px',
            alignItems: 'center',
          }}
          className="nav-links"
        >
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '13px',
                  fontWeight: 400,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: 'rgba(240,236,228,0.55)',
                  textDecoration: 'none',
                  transition: 'color 200ms',
                  cursor: 'none',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#f0ece4' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(240,236,228,0.55)' }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '12px',
            fontWeight: 500,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#050505',
            background: '#c8a96e',
            padding: '10px 24px',
            textDecoration: 'none',
            cursor: 'none',
            transition: 'background 200ms',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#d4b87a' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#c8a96e' }}
          className="nav-cta"
        >
          Start a Project
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'none',
            padding: '8px',
            flexDirection: 'column',
            gap: '5px',
          }}
          className="nav-hamburger"
        >
          <span style={{ display: 'block', width: '24px', height: '1px', background: '#f0ece4', transition: 'transform 300ms', transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <span style={{ display: 'block', width: '24px', height: '1px', background: '#f0ece4', transition: 'opacity 300ms', opacity: menuOpen ? 0 : 1 }} />
          <span style={{ display: 'block', width: '24px', height: '1px', background: '#f0ece4', transition: 'transform 300ms', transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          background: 'rgba(5,5,5,0.97)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '40px',
          transition: 'opacity 400ms, visibility 400ms',
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? 'visible' : 'hidden',
        }}
        className="mobile-menu"
      >
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '52px',
              fontWeight: 700,
              color: '#f0ece4',
              textDecoration: 'none',
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              opacity: menuOpen ? 1 : 0,
              transition: `transform 500ms ${i * 60}ms cubic-bezier(0.16,1,0.3,1), opacity 500ms ${i * 60}ms`,
            }}
          >
            {link}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
