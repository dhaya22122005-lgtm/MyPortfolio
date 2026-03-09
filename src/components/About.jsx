import React, { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaUser, FaCode, FaShieldAlt } from 'react-icons/fa'

gsap.registerPlugin(ScrollTrigger)

function SectionTitle({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <h2 className="text-4xl font-serif font-bold text-paper-white">{title}</h2>
      <div className="mt-4 flex items-center gap-4">
        <svg className="w-16 h-1" viewBox="0 0 100 4">
          <line x1="0" y1="2" x2="100" y2="2" stroke="#b91c1c" strokeWidth="2" />
        </svg>
        <span className="text-gray-500 text-sm tracking-widest uppercase">{subtitle}</span>
      </div>
    </motion.div>
  )
}

function StatCard({ icon, value, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -5, 
        scale: 1.02,
        boxShadow: "0 15px 30px rgba(0, 0, 0, 0.3), 0 0 20px rgba(181, 28, 28, 0.1)"
      }}
      className="p-6 bg-ink-dark border border-gray-800 rounded-lg hover:border-seal-red/50 transition-all duration-300 group relative overflow-hidden"
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-seal-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Corner decorations */}
      <div className="absolute top-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-seal-red" />
      </div>
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-seal-red/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-seal-red group-hover:text-white transition-all duration-300">
          <span className="text-seal-red text-xl group-hover:text-white transition-colors">{icon}</span>
        </div>
        <div className="text-3xl font-bold text-paper-white group-hover:text-seal-red transition-colors">{value}</div>
        <div className="text-gray-500 text-sm mt-1">{label}</div>
      </div>
    </motion.div>
  )
}

export default function About() {
  const containerRef = useRef(null)
  const textRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.3 })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="py-12">
      <SectionTitle title="THE JOURNEY" subtitle="My Path in Code" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <motion.div
          ref={textRef}
          className="bg-ink-dark/50 border border-gray-800 p-8 rounded-xl relative overflow-hidden group"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="absolute top-4 right-4 w-16 h-16 border border-seal-red/20 rounded-full" />
            <div className="absolute top-8 right-8 w-12 h-12 border border-seal-red/10 rounded-full" />
          </div>
          
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-12 h-12">
            <div className="absolute top-3 left-3 w-3 h-3 border-l-2 border-t-2 border-seal-red opacity-50" />
          </div>
          <div className="absolute bottom-0 right-0 w-12 h-12">
            <div className="absolute bottom-3 right-3 w-3 h-3 border-r-2 border-b-2 border-seal-red opacity-50" />
          </div>

          <h3 className="text-xl font-semibold text-paper-white mb-4 relative z-10">About Me</h3>
          <p className="text-gray-400 leading-relaxed relative z-10">
            I'm a self-motivated developer who combines backend logic with intuitive UI design. 
            I focus on structured, maintainable code and modern architecture. With expertise in 
            React, Spring Boot, REST APIs, JWT authentication, and Tailwind CSS, I build 
            applications that are secure, scalable, and delightful to use.
          </p>
          <p className="text-gray-400 leading-relaxed mt-4 relative z-10">
            My journey in software development is driven by a passion for creating impactful 
            solutions and continuously learning new technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatCard 
            icon={<FaCode />} 
            value="2+" 
            label="Full Stack Projects" 
            delay={0.1}
          />
          <StatCard 
            icon={<FaUser />} 
            value="5+" 
            label="Core Technologies" 
            delay={0.2}
          />
          <StatCard 
            icon={<FaShieldAlt />} 
            value="Security" 
            label="Focused Development" 
            delay={0.3}
          />
        </div>
      </div>
    </div>
  )
}

