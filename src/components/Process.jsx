import { useEffect, useRef, useState } from 'react'

const processSteps = [
  {
    phase: 'Phase 01',
    title: 'Discover',
    duration: '1–2 weeks',
    description: 'Deep immersion into your world. We research competitors, interview stakeholders, and map the cultural landscape to find the white space where your brand can own territory.',
    items: ['Brand audit', 'Competitor mapping', 'Stakeholder interviews', 'Cultural research'],
  },
  {
    phase: 'Phase 02',
    title: 'Define',
    duration: '1–2 weeks',
    description: 'From insight to strategy. We distill research into a clear creative brief — the north star that guides every decision from typography to interaction pattern.',
    items: ['Creative strategy', 'Brand positioning', 'Creative brief', 'Concept development'],
  },
  {
    phase: 'Phase 03',
    title: 'Design',
    duration: '4–8 weeks',
    description: 'The making. Multiple concept routes, refined through collaborative iteration until we reach the work that feels inevitable — like it couldn\'t have been any other way.',
    items: ['Concept explorations', 'Design iterations', 'Prototype & test', 'System building'],
  },
  {
    phase: 'Phase 04',
    title: 'Deliver',
    duration: '1–2 weeks',
    description: 'Handoff that enables independence. Comprehensive documentation, guidelines, and asset libraries ensure your team can steward the work long after we\'re done.',
    items: ['Final production', 'Asset delivery', 'Brand guidelines', 'Team onboarding'],
  },
]

export default function Process() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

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
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Auto-advance
  useEffect(() => {
    if (!visible) return
    const timer = setInterval(() => {
      setActiveStep((s) => (s + 1) % processSteps.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [visible])

  const step = processSteps[activeStep]

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{
        padding: '120px 48px',
        borderTop: '1px solid rgba(240,236,228,0.05)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          width: '800px',
          height: '400px',
          background: 'radial-gradient(ellipse at center bottom, rgba(200,169,110,0.04) 0%, transparent 70%)',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
      />

      {/* Heading */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 700ms, transform 700ms cubic-bezier(0.16,1,0.3,1)',
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            letterSpacing: '2px',
            color: 'rgba(200,169,110,0.7)',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          Our Process
        </div>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(40px, 5vw, 72px)',
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: '-2px',
            color: '#f0ece4',
          }}
        >
          How we work.
        </h2>
      </div>

      {/* Process display */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1px',
          background: 'rgba(240,236,228,0.06)',
          border: '1px solid rgba(240,236,228,0.06)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 700ms 200ms',
        }}
        className="process-grid"
      >
        {/* Phase navigation */}
        <div style={{ background: 'var(--bg)' }}>
          {processSteps.map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              style={{
                width: '100%',
                padding: '32px 40px',
                background: activeStep === i ? 'rgba(240,236,228,0.03)' : 'transparent',
                border: 'none',
                borderBottom: i < processSteps.length - 1 ? '1px solid rgba(240,236,228,0.06)' : 'none',
                borderLeft: `3px solid ${activeStep === i ? '#c8a96e' : 'transparent'}`,
                textAlign: 'left',
                cursor: 'none',
                transition: 'background 300ms, border-color 300ms',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '20px',
              }}
              onMouseEnter={(e) => {
                if (activeStep !== i) e.currentTarget.style.background = 'rgba(240,236,228,0.02)'
              }}
              onMouseLeave={(e) => {
                if (activeStep !== i) e.currentTarget.style.background = 'transparent'
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '10px',
                    letterSpacing: '1.5px',
                    color: activeStep === i ? '#c8a96e' : 'rgba(240,236,228,0.25)',
                    textTransform: 'uppercase',
                    marginBottom: '6px',
                    transition: 'color 300ms',
                  }}
                >
                  {s.phase}
                </div>
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '26px',
                    fontWeight: 700,
                    color: activeStep === i ? '#f0ece4' : 'rgba(240,236,228,0.45)',
                    letterSpacing: '-0.5px',
                    transition: 'color 300ms',
                  }}
                >
                  {s.title}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  color: 'rgba(240,236,228,0.2)',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.duration}
              </div>
            </button>
          ))}
        </div>

        {/* Active step detail */}
        <div
          style={{
            background: 'var(--bg)',
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: '400px',
          }}
        >
          <div
            key={activeStep}
            style={{
              animation: 'fadeSlideIn 400ms cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '11px',
                letterSpacing: '2px',
                color: '#c8a96e',
                textTransform: 'uppercase',
                marginBottom: '24px',
              }}
            >
              {step.phase} — {step.duration}
            </div>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: '-1.5px',
                color: '#f0ece4',
                marginBottom: '24px',
              }}
            >
              {step.title}
            </h3>
            <p
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '15px',
                fontWeight: 300,
                color: 'rgba(240,236,228,0.5)',
                lineHeight: 1.8,
                marginBottom: '32px',
              }}
            >
              {step.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {step.items.map((item, i) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    animation: `fadeSlideIn 400ms ${i * 60}ms cubic-bezier(0.16,1,0.3,1) both`,
                  }}
                >
                  <div
                    style={{
                      width: '4px',
                      height: '4px',
                      background: '#c8a96e',
                      borderRadius: '50%',
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '13px',
                      color: 'rgba(240,236,228,0.55)',
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress dots */}
          <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '40px' }}>
            {processSteps.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                aria-label={`Step ${i + 1}`}
                style={{
                  width: i === activeStep ? '24px' : '6px',
                  height: '6px',
                  background: i === activeStep ? '#c8a96e' : 'rgba(240,236,228,0.15)',
                  border: 'none',
                  borderRadius: '3px',
                  cursor: 'none',
                  padding: 0,
                  transition: 'width 300ms cubic-bezier(0.16,1,0.3,1), background 300ms',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 768px) {
          #process { padding: 80px 24px; }
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
