import React, { useState, useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Loading from './components/Loading'
import InkBackground from './components/InkBackground'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [showMainContent, setShowMainContent] = useState(false)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [])

  const handleEnterArena = () => {
    setShowMainContent(true)
  }

  return (
    <div className="min-h-screen bg-ink-black text-paper-white font-sans">
      {!showMainContent && (
        <Loading onEnter={handleEnterArena} />
      )}

      {showMainContent && (
        <>
          <InkBackground />
          <Navbar />
          
          <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <section id="home" className="min-h-screen pt-24 flex items-center">
              <Hero />
            </section>

            <section id="journey" className="min-h-screen py-20 flex items-center">
              <About />
            </section>

            <section id="arsenal" className="min-h-screen py-20 flex items-center">
              <Skills />
            </section>

            <section id="battles" className="min-h-screen py-20 flex items-center">
              <Projects />
            </section>

            <section id="honors" className="min-h-screen py-20 flex items-center">
              <Achievements />
            </section>

            <section id="contact" className="min-h-screen py-20 pb-12 flex items-center">
              <Contact />
            </section>
          </main>
        </>
      )}
    </div>
  )
}

