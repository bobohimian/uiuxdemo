import { useEffect, useRef, useState } from 'react'

const services = [
  {
    number: '01',
    title: 'Brand Strategy & Identity',
    description: 'From verbal identity to visual systems, we build brands that endure across every medium and touchpoint.',
    tags: ['Naming', 'Logo Design', 'Brand Guidelines', 'Visual Systems'],
  },
  {
    number: '02',
    title: 'Digital Experience Design',
    description: 'Websites, apps, and interactive installations that merge aesthetic precision with functional clarity.',
    tags: ['UX/UI Design', 'Interaction Design', 'Prototyping', 'WebGL'],
  },
  {
    number: '03',
    title: 'Motion & Film Direction',
    description: 'Brand films, title sequences, and motion graphics that give your brand language a voice in time.',
    tags: ['Motion Design', 'VFX', 'Film Direction', 'Animation'],
  },
  {
    number: '04',
    title: 'Creative Technology',
    description: 'Bespoke technical solutions — from generative art systems to spatial computing interfaces.',
    tags: ['Front-end Dev', 'Creative Coding', 'AR/VR', 'AI Integration'],
  },
]

function ServiceItem({ service, index }) {
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 100)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [index])

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '40px 0',
        borderBottom: '1px solid rgba(240,236,228,0.08)',
        display: 'grid',
        gridTemplateColumns: '80px 1fr auto',
        gap: '32px',
        alignItems: 'start',
        cursor: 'none',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-20px)',
        transition: `opacity 600ms cubic-bezier(0.16,1,0.3,1), transform 600ms cubic-bezier(0.16,1,0.3,1)`,
      }}
    >
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          letterSpacing: '1.5px',
          color: hovered ? '#c8a96e' : 'rgba(240,236,228,0.2)',
          transition: 'color 300ms',
          paddingTop: '8px',
        }}
      >
        {service.number}
      </div>

      <div>
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(22px, 2.5vw, 32px)',
            fontWeight: 700,
            color: hovered ? '#f0ece4' : 'rgba(240,236,228,0.85)',
            lineHeight: 1.15,
            letterSpacing: '-0.5px',
            marginBottom: '12px',
            transition: 'color 300ms',
          }}
        >
          {service.title}
        </h3>

        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '14px',
            color: 'rgba(240,236,228,0.4)',
            lineHeight: 1.7,
            maxWidth: '480px',
            marginBottom: '16px',
          }}
        >
          {service.description}
        </p>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            maxHeight: hovered ? '100px' : '0',
            overflow: 'hidden',
            opacity: hovered ? 1 : 0,
            transition: 'max-height 400ms cubic-bezier(0.16,1,0.3,1), opacity 300ms',
          }}
        >
          {service.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: 'rgba(200,169,110,0.7)',
                border: '1px solid rgba(200,169,110,0.2)',
                padding: '4px 10px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Arrow */}
      <div
        style={{
          paddingTop: '8px',
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0) rotate(0deg)' : 'translateX(-8px) rotate(-45deg)',
          transition: 'opacity 300ms, transform 300ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M3 10h14M10 4l6 6-6 6" stroke="#c8a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

export default function Studio() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="studio"
      ref={sectionRef}
      style={{
        padding: '120px 48px 80px',
        position: 'relative',
        borderTop: '1px solid rgba(240,236,228,0.05)',
      }}
    >
      {/* Background texture */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(200,169,110,0.03) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr',
          gap: '80px',
          alignItems: 'start',
          marginBottom: '100px',
        }}
        className="studio-intro-grid"
      >
        {/* Left: heading */}
        <div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              letterSpacing: '2px',
              color: 'rgba(200,169,110,0.7)',
              textTransform: 'uppercase',
              marginBottom: '24px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 600ms, transform 600ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            The Studio
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(40px, 5vw, 72px)',
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: '-2px',
              color: '#f0ece4',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 700ms 100ms, transform 700ms 100ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            We don't
            <br />
            design things.
            <br />
            <em
              style={{
                color: 'transparent',
                WebkitTextStroke: '1px rgba(240,236,228,0.3)',
                fontStyle: 'italic',
              }}
            >
              We design futures.
            </em>
          </h2>

          {/* Decorative line */}
          <div
            style={{
              marginTop: '40px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 600ms 300ms, transform 600ms 300ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div style={{ width: '40px', height: '1px', background: '#c8a96e' }} />
            <span
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '12px',
                color: 'rgba(240,236,228,0.4)',
                letterSpacing: '1px',
              }}
            >
              FOUNDED 2013 — LONDON
            </span>
          </div>
        </div>

        {/* Right: description */}
        <div
          style={{
            paddingTop: '40px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 700ms 200ms, transform 700ms 200ms cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 300,
              color: 'rgba(240,236,228,0.6)',
              lineHeight: 1.8,
              marginBottom: '32px',
            }}
          >
            Axiom is an independent creative studio founded on the belief that
            the most powerful work exists at the boundary between disciplines.
            We partner with ambitious brands to create work that doesn't fit
            into a single category.
          </p>
          <p
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '15px',
              fontWeight: 400,
              color: 'rgba(240,236,228,0.35)',
              lineHeight: 1.8,
            }}
          >
            Our team of twelve creatives spans visual design, motion, code, and
            strategy — working collectively on every project to ensure nothing
            is left unconsidered.
          </p>
        </div>
      </div>

      {/* Services */}
      <div
        style={{
          borderTop: '1px solid rgba(240,236,228,0.08)',
          paddingTop: '16px',
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            letterSpacing: '2px',
            color: 'rgba(240,236,228,0.2)',
            textTransform: 'uppercase',
            marginBottom: '8px',
          }}
        >
          Services
        </div>
        {services.map((service, i) => (
          <ServiceItem key={service.number} service={service} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .studio-intro-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 768px) {
          #studio { padding: 80px 24px; }
        }
      `}</style>
    </section>
  )
}
