import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    id: '01',
    title: 'Luminary',
    category: 'Brand Identity',
    tags: ['Visual Identity', 'Motion Design'],
    year: '2025',
    description: 'A complete brand overhaul for a luxury perfume house, merging heritage craft with contemporary digital presence.',
    color: '#c8a96e',
    shape: 'circle',
    span: 'tall', // col-span-1, tall
  },
  {
    id: '02',
    title: 'Vortex Protocol',
    category: 'Digital Experience',
    tags: ['WebGL', '3D', 'Interactive'],
    year: '2025',
    description: 'An immersive WebGL experience exploring the intersection of data visualization and fine art.',
    color: '#6e9ec8',
    shape: 'triangle',
    span: 'wide', // col-span-2, normal
  },
  {
    id: '03',
    title: 'Eclipsis',
    category: 'Editorial Design',
    tags: ['Typography', 'Editorial'],
    year: '2024',
    description: 'A digital magazine redefining long-form storytelling through typographic innovation.',
    color: '#c86e9e',
    shape: 'cross',
    span: 'normal',
  },
  {
    id: '04',
    title: 'Manifold',
    category: 'Product Design',
    tags: ['UI/UX', 'SaaS'],
    year: '2024',
    description: 'Enterprise design system built for a Series B fintech — balancing complexity with clarity.',
    color: '#6ec8a9',
    shape: 'grid',
    span: 'normal',
  },
  {
    id: '05',
    title: 'Ghost Circuit',
    category: 'Motion & Film',
    tags: ['Motion', 'VFX', 'Direction'],
    year: '2024',
    description: 'Short-form digital film commissioned for an AI research institute launch event.',
    color: '#a96ec8',
    shape: 'wave',
    span: 'wide',
  },
  {
    id: '06',
    title: 'Meridian OS',
    category: 'Interface Design',
    tags: ['Product', 'Mobile', 'Design System'],
    year: '2023',
    description: 'Complete interface design for a spatial computing OS, built for the next generation of hardware.',
    color: '#c8c86e',
    shape: 'diamond',
    span: 'tall',
  },
]

const categories = ['All', 'Brand Identity', 'Digital Experience', 'Editorial Design', 'Product Design', 'Motion & Film', 'Interface Design']

// Abstract SVG shapes for each project
function AbstractShape({ shape, color, hovered }) {
  const s = {
    transition: 'all 600ms cubic-bezier(0.16,1,0.3,1)',
  }

  if (shape === 'circle') return (
    <svg width="140" height="140" viewBox="0 0 140 140" fill="none" style={s} aria-hidden="true">
      <circle cx="70" cy="70" r="60" stroke={color} strokeWidth="0.75" strokeOpacity="0.5"
        transform={hovered ? 'rotate(30, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 800ms cubic-bezier(0.16,1,0.3,1)' }} />
      <circle cx="70" cy="70" r="38" stroke={color} strokeWidth="0.75" strokeOpacity="0.7"
        transform={hovered ? 'rotate(-20, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 600ms cubic-bezier(0.16,1,0.3,1)' }} />
      <circle cx="70" cy="70" r="16" fill={color} fillOpacity={hovered ? '0.25' : '0.1'}
        style={{ transition: 'fill-opacity 400ms' }} />
      <circle cx="70" cy="70" r="3" fill={color} />
    </svg>
  )

  if (shape === 'triangle') return (
    <svg width="140" height="140" viewBox="0 0 140 140" fill="none" style={s} aria-hidden="true">
      <polygon points="70,15 125,110 15,110" stroke={color} strokeWidth="0.75" strokeOpacity="0.5"
        transform={hovered ? 'rotate(15, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 700ms cubic-bezier(0.16,1,0.3,1)' }} />
      <polygon points="70,35 105,97 35,97" stroke={color} strokeWidth="0.75" strokeOpacity="0.7"
        transform={hovered ? 'rotate(-10, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)' }} />
      <circle cx="70" cy="70" r="4" fill={color} fillOpacity="0.8" />
    </svg>
  )

  if (shape === 'cross') return (
    <svg width="140" height="140" viewBox="0 0 140 140" fill="none" style={s} aria-hidden="true">
      <line x1="70" y1="10" x2="70" y2="130" stroke={color} strokeWidth="0.75" strokeOpacity="0.4" />
      <line x1="10" y1="70" x2="130" y2="70" stroke={color} strokeWidth="0.75" strokeOpacity="0.4" />
      <rect x="40" y="40" width="60" height="60" stroke={color} strokeWidth="0.75" strokeOpacity="0.5"
        transform={hovered ? 'rotate(45, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 600ms cubic-bezier(0.16,1,0.3,1)' }} />
      <rect x="54" y="54" width="32" height="32" stroke={color} strokeWidth="0.75" strokeOpacity="0.7"
        transform={hovered ? 'rotate(-45, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 400ms cubic-bezier(0.16,1,0.3,1)' }} />
      <circle cx="70" cy="70" r="3.5" fill={color} />
    </svg>
  )

  if (shape === 'grid') return (
    <svg width="140" height="140" viewBox="0 0 140 140" fill="none" style={s} aria-hidden="true">
      {[0,1,2,3].map(row => [0,1,2,3].map(col => (
        <rect
          key={`${row}-${col}`}
          x={24 + col * 24} y={24 + row * 24}
          width="16" height="16"
          stroke={color} strokeWidth="0.75"
          strokeOpacity={hovered ? '0.7' : '0.3'}
          fill={row === 1 && col === 1 ? color : row === 2 && col === 2 ? color : 'none'}
          fillOpacity="0.2"
          style={{ transition: `all ${300 + (row + col) * 60}ms cubic-bezier(0.16,1,0.3,1)` }}
        />
      )))}
    </svg>
  )

  if (shape === 'wave') return (
    <svg width="160" height="80" viewBox="0 0 160 80" fill="none" style={s} aria-hidden="true">
      <path
        d={hovered
          ? 'M0,40 C30,15 50,65 80,40 C110,15 130,65 160,40'
          : 'M0,40 C30,20 50,60 80,40 C110,20 130,60 160,40'}
        stroke={color} strokeWidth="1" strokeOpacity="0.6"
        style={{ transition: 'd 600ms cubic-bezier(0.16,1,0.3,1)' }} />
      <path
        d={hovered
          ? 'M0,55 C30,30 50,80 80,55 C110,30 130,80 160,55'
          : 'M0,55 C30,35 50,75 80,55 C110,35 130,75 160,55'}
        stroke={color} strokeWidth="0.75" strokeOpacity="0.35"
        style={{ transition: 'd 700ms cubic-bezier(0.16,1,0.3,1)' }} />
      <path
        d={hovered
          ? 'M0,25 C30,0 50,50 80,25 C110,0 130,50 160,25'
          : 'M0,25 C30,5 50,45 80,25 C110,5 130,45 160,25'}
        stroke={color} strokeWidth="0.5" strokeOpacity="0.2"
        style={{ transition: 'd 800ms cubic-bezier(0.16,1,0.3,1)' }} />
    </svg>
  )

  if (shape === 'diamond') return (
    <svg width="140" height="140" viewBox="0 0 140 140" fill="none" style={s} aria-hidden="true">
      <polygon points="70,10 130,70 70,130 10,70" stroke={color} strokeWidth="0.75" strokeOpacity="0.4"
        transform={hovered ? 'rotate(45, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 700ms cubic-bezier(0.16,1,0.3,1)' }} />
      <polygon points="70,30 110,70 70,110 30,70" stroke={color} strokeWidth="0.75" strokeOpacity="0.65"
        transform={hovered ? 'rotate(-30, 70, 70)' : 'rotate(0, 70, 70)'}
        style={{ transition: 'transform 500ms cubic-bezier(0.16,1,0.3,1)' }} />
      <circle cx="70" cy="70" r="4" fill={color} />
    </svg>
  )

  return null
}

function ProjectCard({ project, index, isWide, isTall }) {
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 80)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [index])

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width / 2)
    const dy = (e.clientY - cy) / (rect.height / 2)
    setTilt({ x: dy * -4, y: dx * 4 })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        background: hovered ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.025)',
        border: `1px solid ${hovered ? 'rgba(240,236,228,0.12)' : 'rgba(240,236,228,0.06)'}`,
        overflow: 'hidden',
        cursor: 'none',
        opacity: visible ? 1 : 0,
        transform: visible
          ? `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(0)`
          : 'translateY(32px)',
        transition: hovered
          ? `opacity 700ms cubic-bezier(0.16,1,0.3,1), border-color 300ms, background 300ms`
          : `opacity 700ms cubic-bezier(0.16,1,0.3,1), transform 600ms cubic-bezier(0.16,1,0.3,1), border-color 300ms, background 300ms`,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        willChange: 'transform',
      }}
    >
      {/* Visual area */}
      <div
        style={{
          flex: isTall ? '1' : 'none',
          height: isTall ? 'auto' : isWide ? '220px' : '240px',
          minHeight: isTall ? '280px' : undefined,
          background: `linear-gradient(135deg, ${project.color}12 0%, ${project.color}06 100%)`,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Animated corner accent */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '40px', height: '1px',
          background: project.color,
          opacity: hovered ? 0.6 : 0.2,
          transition: 'opacity 300ms, width 400ms cubic-bezier(0.16,1,0.3,1)',
        }} />
        <div style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '1px', height: '40px',
          background: project.color,
          opacity: hovered ? 0.6 : 0.2,
          transition: 'opacity 300ms, height 400ms cubic-bezier(0.16,1,0.3,1)',
        }} />

        {/* Ambient glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 50%, ${project.color}15 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 400ms',
          }}
        />

        <AbstractShape shape={project.shape} color={project.color} hovered={hovered} />

        {/* Diagonal hover sweep */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, transparent 40%, ${project.color}12 100%)`,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 500ms',
          }}
        />

        {/* View label */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '20px',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: '#f0ece4',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 250ms, transform 300ms cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          View Project
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1 5h8M5.5 1.5L9 5l-3.5 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* ID watermark */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            letterSpacing: '1px',
            color: `${project.color}50`,
            transition: 'color 300ms',
          }}
        >
          {project.id}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '22px 24px 24px', flexShrink: 0 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '10px',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '9px',
              letterSpacing: '1.5px',
              color: project.color,
              textTransform: 'uppercase',
            }}
          >
            {project.category}
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '9px',
              color: 'rgba(240,236,228,0.2)',
            }}
          >
            {project.year}
          </span>
        </div>

        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: isWide ? '32px' : '24px',
            fontWeight: 700,
            color: '#f0ece4',
            lineHeight: 1.1,
            letterSpacing: '-0.5px',
            marginBottom: '8px',
            transition: 'color 200ms',
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '12px',
            color: 'rgba(240,236,228,0.4)',
            lineHeight: 1.65,
            marginBottom: '14px',
          }}
        >
          {project.description}
        </p>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '8px',
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
                color: 'rgba(240,236,228,0.28)',
                border: '1px solid rgba(240,236,228,0.08)',
                padding: '3px 8px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All')
  const sectionRef = useRef(null)
  const [headingVisible, setHeadingVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeadingVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{ padding: '120px 48px' }}
    >
      {/* Section header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '48px',
          flexWrap: 'wrap',
          gap: '32px',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              letterSpacing: '2px',
              color: 'rgba(200,169,110,0.7)',
              textTransform: 'uppercase',
              marginBottom: '16px',
              opacity: headingVisible ? 1 : 0,
              transform: headingVisible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 600ms, transform 600ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            Selected Work
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(44px, 6vw, 80px)',
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: '-2px',
              color: '#f0ece4',
              opacity: headingVisible ? 1 : 0,
              transform: headingVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 700ms 100ms, transform 700ms 100ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            Our craft,
            <br />
            <span style={{ color: 'transparent', WebkitTextStroke: '1px rgba(240,236,228,0.3)' }}>
              our story.
            </span>
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            flexWrap: 'wrap',
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 700ms 200ms, transform 700ms 200ms cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '9px',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: activeFilter === cat ? '#050505' : 'rgba(240,236,228,0.45)',
                background: activeFilter === cat ? '#c8a96e' : 'transparent',
                border: `1px solid ${activeFilter === cat ? '#c8a96e' : 'rgba(240,236,228,0.1)'}`,
                padding: '6px 12px',
                cursor: 'none',
                transition: 'all 200ms',
              }}
              onMouseEnter={(e) => {
                if (activeFilter !== cat) {
                  e.currentTarget.style.borderColor = 'rgba(240,236,228,0.25)'
                  e.currentTarget.style.color = '#f0ece4'
                }
              }}
              onMouseLeave={(e) => {
                if (activeFilter !== cat) {
                  e.currentTarget.style.borderColor = 'rgba(240,236,228,0.1)'
                  e.currentTarget.style.color = 'rgba(240,236,228,0.45)'
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridAutoRows: 'auto',
          gap: '16px',
        }}
        className="work-grid"
      >
        {filtered.map((project, i) => {
          const isWide = project.span === 'wide'
          const isTall = project.span === 'tall'
          return (
            <div
              key={project.id}
              style={{
                gridColumn: isWide ? 'span 2' : 'span 1',
                gridRow: isTall ? 'span 2' : 'span 1',
              }}
            >
              <ProjectCard project={project} index={i} isWide={isWide} isTall={isTall} />
            </div>
          )
        })}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .work-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .work-grid > div[style*="span 2"] { grid-column: span 1 !important; }
        }
        @media (max-width: 768px) {
          #work { padding: 80px 24px; }
          .work-grid { grid-template-columns: 1fr !important; }
          .work-grid > div[style*="span 2"],
          .work-grid > div[style*="span 1"] { grid-column: span 1 !important; grid-row: span 1 !important; }
        }
      `}</style>
    </section>
  )
}
