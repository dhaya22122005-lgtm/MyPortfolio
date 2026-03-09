import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaJs, FaGitAlt, FaDatabase, FaServer, FaLock } from 'react-icons/fa'
import { SiSpringboot, SiTailwindcss, SiMysql } from 'react-icons/si'

const skills = [
  { name: 'React', icon: <FaReact />, level: 95, desc: 'Hooks, Context, Redux', category: 'Frontend' },
  { name: 'Spring Boot', icon: <SiSpringboot />, level: 88, desc: 'REST APIs, Security', category: 'Backend' },
  { name: 'JavaScript', icon: <FaJs />, level: 90, desc: 'ES6+, Async/Await', category: 'Frontend' },
  { name: 'MySQL', icon: <SiMysql />, level: 88, desc: 'Queries, Optimization', category: 'Database' },
  { name: 'REST APIs', icon: <FaServer />, level: 90, desc: 'API Design', category: 'Backend' },
  { name: 'Git', icon: <FaGitAlt />, level: 92, desc: 'Version Control', category: 'Tools' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 92, desc: 'Utility-first CSS', category: 'Frontend' },
  { name: 'Security', icon: <FaLock />, level: 85, desc: 'JWT, Authentication', category: 'Backend' },
]

function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -8, 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(181, 28, 28, 0.15)"
      }}
      className="group p-6 bg-ink-dark border border-gray-800 rounded-xl hover:border-seal-red/50 transition-all duration-300 relative overflow-hidden min-w-[280px] snap-center"
    >
      {/* Ink texture overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-seal-red/5 via-transparent to-transparent" />
      </div>
      
      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-px h-8 bg-gradient-to-b from-seal-red to-transparent opacity-50" />
        <div className="absolute top-0 right-0 h-px w-8 bg-gradient-to-l from-seal-red to-transparent opacity-50" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-seal-red group-hover:scale-110 group-hover:bg-seal-red group-hover:text-white transition-all duration-300">
            <span className="text-xl">{skill.icon}</span>
          </div>
          <div>
            <h4 className="font-semibold text-paper-white">{skill.name}</h4>
            <p className="text-xs text-gray-500">{skill.desc}</p>
          </div>
        </div>
        
        <div className="relative h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-seal-red to-red-800 rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-xs text-gray-500">{skill.level}%</span>
          <span className="text-xs px-2 py-0.5 bg-gray-800 rounded text-gray-400">{skill.category}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const scrollRef = useRef(null)

  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-4xl font-serif font-bold text-paper-white">THE ARSENAL</h2>
        <div className="mt-4 flex items-center gap-4">
          <svg className="w-16 h-1" viewBox="0 0 100 4">
            <line x1="0" y1="2" x2="100" y2="2" stroke="#b91c1c" strokeWidth="2" />
          </svg>
          <span className="text-gray-500 text-sm tracking-widest uppercase">My Weapons</span>
        </div>
      </motion.div>

      {/* Horizontal scrolling container for mobile */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-ink-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-ink-black to-transparent z-10 pointer-events-none" />
        
        {/* Scrollable container */}
        <div 
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ 
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>

      {/* Grid view for larger screens */}
      <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </div>
  )
}

