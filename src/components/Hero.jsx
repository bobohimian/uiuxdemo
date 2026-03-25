import { useEffect, useRef, useState } from 'react'

// Animated counter hook
function useCounter(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const numeric = parseInt(target.replace(/\D/g, ''), 10)
    const suffix = target.replace(/[0-9]/g, '')
    function step(ts) {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * numeric) + suffix)
      if (progress < 1) requestAnimationFrame(step)
      else setCount(target)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

// Particle canvas background
function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let W, H
    const PARTICLE_COUNT = 55
    const particles = []

    function resize() {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.2 + 0.3,
        alpha: Math.random() * 0.25 + 0.05,
        gold: Math.random() > 0.7,
      })
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.gold
          ? `rgba(200,169,110,${p.alpha})`
          : `rgba(240,236,228,${p.alpha * 0.6})`
        ctx.fill()
      }
      // Draw faint connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(200,169,110,${0.04 * (1 - dist / 110)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity: 0.6,
      }}
    />
  )
}

function SplitText({ text, className, style, delay = 0 }) {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.char').forEach((char, i) => {
            setTimeout(() => {
              char.style.transform = 'translateY(0)'
              char.style.opacity = '1'
            }, delay + i * 25)
          })
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  const words = text.split(' ')

  return (
    <span ref={containerRef} className={className} style={{ display: 'inline', ...style }}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-block', overflow: 'hidden', marginRight: wi < words.length - 1 ? '0.3em' : 0 }}>
          {word.split('').map((char, ci) => (
            <span
              key={ci}
              className="char"
              style={{
                display: 'inline-block',
                transform: 'translateY(110%)',
                opacity: 0,
                transition: 'transform 700ms cubic-bezier(0.16,1,0.3,1), opacity 500ms ease',
              }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const lineRef = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const scrollRef = useRef(null)
  const bgRef = useRef(null)
  const [countersStarted, setCountersStarted] = useState(false)

  const c1 = useCounter('12+', 1600, countersStarted)
  const c2 = useCounter('180+', 2000, countersStarted)
  const c3 = useCounter('40+', 1400, countersStarted)

  useEffect(() => {
    // Animate sub elements in sequence
    const targets = [subRef.current, ctaRef.current, scrollRef.current]
    targets.forEach((el, i) => {
      if (el) {
        setTimeout(() => {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
        }, 1200 + i * 150)
      }
    })
    // Start counters after reveal
    setTimeout(() => setCountersStarted(true), 1400)

    // Parallax on scroll
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`
      }
      if (lineRef.current) {
        lineRef.current.style.transform = `translateY(${window.scrollY * 0.15}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '120px 48px 80px',
      }}
    >
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Background grid */}
      <div
        ref={bgRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-20%',
          backgroundImage: `
            linear-gradient(rgba(240,236,228,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(240,236,228,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          willChange: 'transform',
        }}
      />

      {/* Ambient light blob */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(100,120,200,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(60px)',
        }}
      />

      {/* Year tag */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          letterSpacing: '2px',
          color: 'rgba(200,169,110,0.7)',
          textTransform: 'uppercase',
          marginBottom: '60px',
          opacity: 0,
          transform: 'translateY(16px)',
          transition: 'opacity 600ms, transform 600ms cubic-bezier(0.16,1,0.3,1)',
        }}
        ref={(el) => {
          if (el) setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)' }, 300)
        }}
      >
        © 2026 — Creative Studio
      </div>

      {/* Main headline */}
      <h1
        ref={lineRef}
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(64px, 9vw, 160px)',
          fontWeight: 900,
          lineHeight: 0.92,
          letterSpacing: '-3px',
          color: '#f0ece4',
          position: 'relative',
          zIndex: 1,
          marginBottom: '24px',
        }}
      >
        <SplitText text="We craft" delay={400} />{' '}
        <br />
        <span style={{ position: 'relative', display: 'inline-block' }}>
          <SplitText
            text="digital"
            delay={500}
            style={{ color: 'transparent', WebkitTextStroke: '1px rgba(240,236,228,0.4)' }}
          />
        </span>{' '}
        <SplitText text="art" delay={700} />
      </h1>

      {/* Divider line */}
      <div
        style={{
          width: '80px',
          height: '1px',
          background: 'rgba(200,169,110,0.5)',
          marginBottom: '32px',
          opacity: 0,
          transform: 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'opacity 600ms 900ms, transform 800ms 900ms cubic-bezier(0.16,1,0.3,1)',
        }}
        ref={(el) => {
          if (el) setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'scaleX(1)' }, 900)
        }}
      />

      {/* Subtext */}
      <div
        ref={subRef}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '80px',
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'opacity 700ms, transform 700ms cubic-bezier(0.16,1,0.3,1)',
          flexWrap: 'wrap',
        }}
      >
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '16px',
            fontWeight: 300,
            color: 'rgba(240,236,228,0.55)',
            maxWidth: '340px',
            lineHeight: 1.7,
          }}
        >
          We are a collective of designers and technologists building
          experiences that exist at the intersection of art and code.
        </p>

        <div style={{ display: 'flex', gap: '48px' }}>
          {[['Years Active', c1], ['Projects Shipped', c2], ['Awards Won', c3]].map(([label, num]) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '40px',
                  fontWeight: 700,
                  color: '#c8a96e',
                  lineHeight: 1,
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: 'rgba(240,236,228,0.35)',
                  marginTop: '6px',
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        ref={ctaRef}
        style={{
          marginTop: '60px',
          display: 'flex',
          gap: '20px',
          alignItems: 'center',
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'opacity 700ms, transform 700ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <a
          href="#work"
          data-cursor
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '13px',
            fontWeight: 500,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#050505',
            background: '#c8a96e',
            padding: '16px 36px',
            textDecoration: 'none',
            cursor: 'none',
            transition: 'background 200ms, transform 150ms',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#d4b87a'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#c8a96e'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
          onMouseDown={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
        >
          View Our Work
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>

        <a
          href="#studio"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '13px',
            fontWeight: 400,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: 'rgba(240,236,228,0.55)',
            textDecoration: 'none',
            cursor: 'none',
            transition: 'color 200ms',
            borderBottom: '1px solid rgba(240,236,228,0.15)',
            paddingBottom: '2px',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#f0ece4' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(240,236,228,0.55)' }}
        >
          About Studio
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        style={{
          position: 'absolute',
          bottom: '40px',
          right: '48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
          opacity: 0,
          transform: 'translateY(20px)',
          transition: 'opacity 700ms, transform 700ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9px',
            letterSpacing: '2px',
            color: 'rgba(240,236,228,0.3)',
            textTransform: 'uppercase',
            writingMode: 'vertical-rl',
          }}
        >
          Scroll
        </div>
        <div
          style={{
            width: '1px',
            height: '60px',
            background: 'rgba(240,236,228,0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              width: '100%',
              height: '30px',
              background: 'linear-gradient(to bottom, transparent, #c8a96e, transparent)',
              animation: 'scrollLine 1.8s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-30px); }
          100% { transform: translateY(60px); }
        }
        @media (max-width: 768px) {
          #hero { padding: 100px 24px 80px; }
          #hero h1 { letter-spacing: -1.5px; }
        }
      `}</style>
    </section>
  )
}
