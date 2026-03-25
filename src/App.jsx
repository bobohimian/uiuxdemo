import { useState } from 'react'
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

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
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
          <Process />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
