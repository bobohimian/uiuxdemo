import { useEffect, useRef, useState } from 'react'

const testimonials = [
  {
    quote: "Axiom didn't just deliver a brand — they handed us a lens through which we see and present everything we do.",
    name: 'Mara Voss',
    role: 'Founder, Voss Atelier',
    initial: 'M',
  },
  {
    quote: "The rigour, the craft, and the genuine care they brought to every decision is something I've rarely experienced with any creative partner.",
    name: 'James Okafor',
    role: 'CPO, Meridian Systems',
    initial: 'J',
  },
  {
    quote: "Six months after launch and people still ask who made the website. It opens conversations before we even start talking.",
    name: 'Selin Kaya',
    role: 'Director, Eclipsis Journal',
    initial: 'S',
  },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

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

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((i) => (i + 1) % testimonials.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(240,236,228,0.1)',
    color: '#f0ece4',
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: '14px',
    padding: '16px 20px',
    outline: 'none',
    transition: 'border-color 200ms',
    cursor: 'none',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        padding: '120px 48px 80px',
        borderTop: '1px solid rgba(240,236,228,0.05)',
        position: 'relative',
      }}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(200,169,110,0.3) 50%, transparent 100%)',
        }}
      />

      {/* Heading */}
      <div
        style={{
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
          Start a Conversation
        </div>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(44px, 6vw, 80px)',
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: '-2px',
            color: '#f0ece4',
          }}
        >
          Let's make
          <br />
          <em style={{ fontStyle: 'italic', color: 'transparent', WebkitTextStroke: '1px rgba(240,236,228,0.3)' }}>
            something
          </em>{' '}
          together.
        </h2>
      </div>

      {/* Two-column layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'start',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 700ms 200ms, transform 700ms 200ms cubic-bezier(0.16,1,0.3,1)',
        }}
        className="contact-grid"
      >
        {/* Left: form */}
        <div>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="form-row">
                <div>
                  <label
                    htmlFor="contact-name"
                    style={{
                      display: 'block',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: 'rgba(240,236,228,0.3)',
                      marginBottom: '8px',
                    }}
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    style={{ ...inputStyle }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.4)' }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(240,236,228,0.1)' }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    style={{
                      display: 'block',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '9px',
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      color: 'rgba(240,236,228,0.3)',
                      marginBottom: '8px',
                    }}
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    style={{ ...inputStyle }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.4)' }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(240,236,228,0.1)' }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-project"
                  style={{
                    display: 'block',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    color: 'rgba(240,236,228,0.3)',
                    marginBottom: '8px',
                  }}
                >
                  Project Type
                </label>
                <select
                  id="contact-project"
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  style={{ ...inputStyle, appearance: 'none' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.4)' }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(240,236,228,0.1)' }}
                >
                  <option value="" style={{ background: '#050505' }}>Select a service</option>
                  <option value="brand" style={{ background: '#050505' }}>Brand Identity</option>
                  <option value="digital" style={{ background: '#050505' }}>Digital Experience</option>
                  <option value="motion" style={{ background: '#050505' }}>Motion & Film</option>
                  <option value="tech" style={{ background: '#050505' }}>Creative Technology</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  style={{
                    display: 'block',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '1.5px',
                    textTransform: 'uppercase',
                    color: 'rgba(240,236,228,0.3)',
                    marginBottom: '8px',
                  }}
                >
                  Tell us about your project
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="What are you trying to achieve?"
                  style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(200,169,110,0.4)' }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(240,236,228,0.1)' }}
                />
              </div>

              <button
                type="submit"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  color: '#050505',
                  background: '#c8a96e',
                  border: 'none',
                  padding: '18px 40px',
                  cursor: 'none',
                  alignSelf: 'flex-start',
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
              >
                Send Message
              </button>
            </form>
          ) : (
            <div
              style={{
                padding: '60px',
                border: '1px solid rgba(200,169,110,0.2)',
                textAlign: 'center',
                animation: 'fadeSlideIn 500ms cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  border: '1px solid #c8a96e',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10l5 5 7-8" stroke="#c8a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '24px',
                  fontWeight: 700,
                  color: '#f0ece4',
                  marginBottom: '12px',
                }}
              >
                Message received
              </p>
              <p
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '14px',
                  color: 'rgba(240,236,228,0.4)',
                  lineHeight: 1.7,
                }}
              >
                We'll review your enquiry and respond within 48 hours.
              </p>
            </div>
          )}
        </div>

        {/* Right: info + testimonial */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {/* Contact details */}
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'rgba(240,236,228,0.25)',
                marginBottom: '20px',
              }}
            >
              Direct Contact
            </div>
            {[['Email', 'hello@axiomstudio.co'], ['Phone', '+44 20 7946 0958'], ['Location', 'Shoreditch, London EC1']].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: '1px solid rgba(240,236,228,0.06)',
                }}
              >
                <span
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '10px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: 'rgba(240,236,228,0.3)',
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '14px',
                    color: 'rgba(240,236,228,0.7)',
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '10px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: 'rgba(240,236,228,0.25)',
                marginBottom: '16px',
              }}
            >
              Follow Along
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {[
                { label: 'Instagram', handle: '@axiomstudio' },
                { label: 'Twitter', handle: '@axiom_hq' },
                { label: 'Dribbble', handle: 'axiomstudio' },
                { label: 'LinkedIn', handle: 'Axiom Studio' },
              ].map(({ label, handle }) => (
                <a
                  key={label}
                  href="#"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '9px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    color: 'rgba(240,236,228,0.35)',
                    textDecoration: 'none',
                    border: '1px solid rgba(240,236,228,0.08)',
                    padding: '6px 12px',
                    cursor: 'none',
                    transition: 'color 200ms, border-color 200ms',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#c8a96e'
                    e.currentTarget.style.borderColor = 'rgba(200,169,110,0.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(240,236,228,0.35)'
                    e.currentTarget.style.borderColor = 'rgba(240,236,228,0.08)'
                  }}
                >
                  {label}
                  <svg width="7" height="7" viewBox="0 0 7 7" fill="none" aria-hidden="true">
                    <path d="M1 6L6 1M6 1H2.5M6 1V4.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Availability badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 20px',
              border: '1px solid rgba(100,200,120,0.15)',
              background: 'rgba(100,200,120,0.04)',
            }}
          >
            <div style={{ position: 'relative', width: '8px', height: '8px' }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: '#64c878',
                borderRadius: '50%',
                animation: 'pingAvail 2s ease-in-out infinite',
              }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: '#64c878',
                borderRadius: '50%',
              }} />
            </div>
            <span style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '10px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: 'rgba(100,200,120,0.8)',
            }}>
              Available for new projects — Q3 2026
            </span>
          </div>

          {/* Testimonial */}
          <div
            style={{
              padding: '32px',
              border: '1px solid rgba(240,236,228,0.06)',
              background: 'rgba(255,255,255,0.02)',
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '20px',
                fontStyle: 'italic',
                color: 'rgba(240,236,228,0.7)',
                lineHeight: 1.6,
                marginBottom: '24px',
                key: activeTestimonial,
                animation: 'fadeSlideIn 400ms cubic-bezier(0.16,1,0.3,1)',
              }}
              key={activeTestimonial}
            >
              "{testimonials[activeTestimonial].quote}"
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'rgba(200,169,110,0.15)',
                  border: '1px solid rgba(200,169,110,0.3)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '14px',
                  fontWeight: 700,
                  color: '#c8a96e',
                }}
              >
                {testimonials[activeTestimonial].initial}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#f0ece4',
                  }}
                >
                  {testimonials[activeTestimonial].name}
                </div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '10px',
                    color: 'rgba(240,236,228,0.3)',
                    marginTop: '2px',
                  }}
                >
                  {testimonials[activeTestimonial].role}
                </div>
              </div>
            </div>

            {/* Testimonial dots */}
            <div style={{ display: 'flex', gap: '6px', marginTop: '20px' }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  style={{
                    width: i === activeTestimonial ? '20px' : '6px',
                    height: '4px',
                    background: i === activeTestimonial ? '#c8a96e' : 'rgba(240,236,228,0.15)',
                    border: 'none',
                    borderRadius: '2px',
                    padding: 0,
                    cursor: 'none',
                    transition: 'width 300ms cubic-bezier(0.16,1,0.3,1), background 300ms',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pingAvail {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(2); opacity: 0; }
        }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          #contact { padding: 80px 24px; }
        }
      `}</style>
    </section>
  )
}
