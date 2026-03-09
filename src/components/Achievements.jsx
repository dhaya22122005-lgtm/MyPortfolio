import React from 'react'
import { motion } from 'framer-motion'
import { FaDownload, FaTrophy, FaCertificate } from 'react-icons/fa'

const achievements = [
  {
    title: 'Best Team Award',
    subtitle: 'Sri Eshwar College Hackathon (2024)',
    description: 'Recognized for exceptional teamwork, problem-solving, and innovative solution delivery under strict time constraints.',
    icon: <FaTrophy />
  },
  {
    title: 'Infosys Springboard Certification',
    subtitle: 'Java Programming (2024)',
    description: 'Completed in-depth training focused on object-oriented programming and practical application development.',
    icon: <FaCertificate />
  }
]

function TimelineItem({ achievement, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="relative pl-8 pb-8 last:pb-0"
    >
      {/* Timeline dot with glow */}
      <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-seal-red flex items-center justify-center z-10">
        <span className="text-xs text-white">{index + 1}</span>
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-seal-red animate-ping opacity-30" />
      </div>
      
      {/* Timeline line with gradient */}
      <div className="absolute left-2.5 top-6 w-0.5 h-[calc(100%-1.5rem)]">
        <div className="w-full h-full bg-gradient-to-b from-seal-red via-seal-red/50 to-gray-800" />
      </div>
      
      <div className="p-6 bg-ink-dark border border-gray-800 rounded-xl hover:border-seal-red/50 transition-all duration-300 group">
        {/* Corner decorations */}
        <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-seal-red" />
        </div>
        <div className="absolute bottom-0 left-0 w-12 h-12 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-seal-red" />
        </div>
        
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-seal-red/10 rounded-lg flex items-center justify-center text-seal-red flex-shrink-0 group-hover:bg-sealRed group-hover:text-white transition-all duration-300">
            {achievement.icon}
          </div>
          <div>
            <h4 className="font-semibold text-paper-white group-hover:text-seal-red transition-colors">{achievement.title}</h4>
            <p className="text-seal-red text-sm mt-1">{achievement.subtitle}</p>
            <p className="mt-2 text-gray-400 text-sm leading-relaxed">{achievement.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Achievements() {
  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-4xl font-serif font-bold text-paper-white">THE HONORS</h2>
        <div className="mt-4 flex items-center gap-4">
          <svg className="w-16 h-1" viewBox="0 0 100 4">
            <line x1="0" y1="2" x2="100" y2="2" stroke="#b91c1c" strokeWidth="2" />
          </svg>
          <span className="text-gray-500 text-sm tracking-widest uppercase">Achievements</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-10 p-6 bg-ink-dark border border-gray-800 rounded-xl"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-paper-white">Download Resume</h3>
            <p className="text-sm text-gray-500 mt-1">Get my full resume with detailed work experience and education</p>
          </div>
          <motion.a 
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(181, 28, 28, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            href="/Dhayanandh_Resume.pdf" 
            download="Dhayanandh_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 bg-seal-red hover:bg-red-800 text-white font-semibold rounded-lg transition-all duration-200"
          >
            <FaDownload />
            Download PDF
          </motion.a>
        </div>
      </motion.div>

      <div className="relative">
        {achievements.map((achievement, index) => (
          <TimelineItem key={achievement.title} achievement={achievement} index={index} />
        ))}
      </div>
    </div>
  )
}

