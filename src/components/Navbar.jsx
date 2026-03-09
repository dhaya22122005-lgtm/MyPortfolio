import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import scrollToId from '../utils/scrollToId'

const navItems = [
  { name: 'HOME', href: 'home' },
  { name: 'JOURNEY', href: 'journey' },
  { name: 'ARSENAL', href: 'arsenal' },
  { name: 'BATTLES', href: 'battles' },
  { name: 'HONORS', href: 'honors' },
  { name: 'CONTACT', href: 'contact' }
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const { scrollYProgress } = useScroll()
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.95])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map(item => document.getElementById(item.href))
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].href)
          break
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    scrollToId(href)
    setMobileMenuOpen(false)
  }

  return (
    <motion.header 
      style={{ backgroundOpacity }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm"
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.button
            whileHover={{ 
              scale: 1.05,
              textShadow: "0 0 20px rgba(181, 28, 28, 0.5)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToId('home')}
            className="text-xl font-serif font-bold tracking-wider text-paper-white hover:text-seal-red transition-colors relative"
          >
            DHAYANANDH
            {/* Decorative underline */}
            <motion.span
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              className="absolute -bottom-1 left-0 w-full h-0.5 bg-seal-red origin-left"
            />
          </motion.button>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                whileHover={{ 
                  scale: 1.05,
                  textShadow: "0 0 10px rgba(181, 28, 28, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item.href)}
                className={`relative px-3 py-2 text-xs font-medium tracking-widest transition-all duration-200 ${
                  activeSection === item.href 
                    ? 'text-seal-red' 
                    : 'text-gray-400 hover:text-paper-white'
                }`}
              >
                {item.name}
                {/* Ink brush underline effect */}
                {activeSection === item.href && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-1/2 w-8 h-0.5 bg-seal-red -translate-x-1/2"
                    style={{
                      boxShadow: "0 0 10px rgba(181, 28, 28, 0.5)"
                    }}
                  />
                )}
                {/* Hover underline */}
                <span className="absolute -bottom-1 left-1/2 w-0 h-0.5 bg-seal-red -translate-x-1/2 transition-all duration-200 group-hover:w-full" />
              </motion.button>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-paper-white focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-800"
          >
            <div className="px-2 py-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`block w-full text-left px-3 py-2 text-sm font-medium tracking-wide transition-colors ${
                    activeSection === item.href
                      ? 'text-seal-red bg-gray-800/50'
                      : 'text-gray-400 hover:text-paper-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>
    </motion.header>
  )
}

