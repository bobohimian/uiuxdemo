import { useState, useEffect } from 'react'
import Lenis from 'lenis'
import './App.css'
import LoadingScreen from './components/LoadingScreen'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Work from './components/Work'
import Studio from './components/Studio'
import Process from './components/Process'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Film grain overlay using SVG feTurbulence + canvas
function FilmGrain() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: 0.032,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
        mixBlendMode: 'overlay',
      }}
    />
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)

  // Lenis smooth scroll
  useEffect(() => {
    if (!loaded) return
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    const rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [loaded])

  return (
    <>
      {/* Film grain */}
      <FilmGrain />

      {/* Custom cursor — desktop only */}
      <Cursor />

      {/* Loading screen */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {/* Main site */}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 600ms 100ms ease',
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Work />
          <Studio />
          <Marquee variant="awards" />
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
