import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'

const projects = [
  {
    title: 'Digital Locker Application',
    tagline: 'Secure Document Management System',
    description: 'Secure document management system allowing users to upload, store, and manage personal files with JWT authentication.',
    image: 'https://images.unsplash.com/photo-1555421689-492a1880c87c?w=800&h=400&fit=crop',
    tech: ['React', 'Spring Boot', 'JWT', 'MySQL', 'Tailwind CSS'],
    features: ['Secure login system', 'Document upload', 'User dashboard', 'Secure storage'],
    github: 'https://github.com/dhaya22122005-lgtm',
    demo: '#'
  },
  {
    title: 'Disaster Relief Application',
    tagline: 'Emergency Response Platform',
    description: 'Web platform that provides real-time disaster information and emergency resources using location-based services.',
    image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?w=800&h=400&fit=crop',
    tech: ['React', 'REST APIs', 'Tailwind CSS', 'Location APIs'],
    features: ['Disaster reporting', 'Location detection', 'Emergency resources', 'Real-time updates'],
    github: 'https://github.com/dhaya22122005-lgtm',
    demo: '#'
  },
  {
    title: 'AI Smart Nutrition System',
    tagline: 'AI-Driven Nutrition Assistant',
    description: 'AI-driven nutrition assistant that helps users track meals and receive smart diet recommendations.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=400&fit=crop',
    tech: ['React', 'Spring Boot', 'MongoDB', 'JWT'],
    features: ['User authentication', 'Meal tracking', 'Calorie analysis', 'AI recommendations'],
    github: 'https://github.com/dhaya22122005-lgtm',
    demo: '#'
  }
]

function ProjectCard({ project, index }) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -8 }}
        onClick={() => setShowDetails(true)}
        className="group cursor-pointer bg-ink-dark border border-gray-800 rounded-2xl overflow-hidden hover:border-seal-red/50 transition-all duration-300 card-hover"
      >
        <div className="relative h-48 overflow-hidden">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-dark via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-dark/20 to-ink-dark z-10" />
          
          <motion.img 
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
          />
          
          {/* Tagline badge */}
          <div className="absolute top-4 right-4 z-20">
            <div className="px-3 py-1 bg-seal-red/90 backdrop-blur-sm text-white text-xs font-medium rounded">
              {project.tagline}
            </div>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-12 h-12 z-20">
            <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-seal-red opacity-50" />
          </div>
          <div className="absolute bottom-0 right-0 w-12 h-12 z-20">
            <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-seal-red opacity-50" />
          </div>
        </div>
        
        <div className="p-6 relative">
          {/* Ink line */}
          <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
          
          <h3 className="text-xl font-semibold text-paper-white group-hover:text-seal-red transition-colors mt-4">
            {project.title}
          </h3>
          <p className="text-gray-400 text-sm mt-2 line-clamp-2">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((tech) => (
              <span 
                key={tech} 
                className="text-xs px-3 py-1 bg-gray-800/80 backdrop-blur-sm text-gray-300 rounded-full border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        
          <div className="flex gap-3 mt-6 pt-4 border-t border-gray-800">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-seal-red hover:bg-red-800 text-white text-sm font-medium rounded-lg transition-all" 
            >
              <FaExternalLinkAlt className="text-xs" />
              Live Demo
            </motion.button>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-700 hover:border-seal-red text-gray-300 text-sm font-medium rounded-lg transition-all" 
            >
              <FaGithub className="text-sm" />
              Code
            </motion.a>
          </div>
        </div>
      </motion.article>

      <AnimatePresence>
        {showDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setShowDetails(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ink-dark border border-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            >
              {/* Modal decorations */}
              <div className="absolute top-0 left-0 w-20 h-20 z-10">
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-seal-red" />
              </div>
              <div className="absolute top-0 right-0 w-20 h-20 z-10">
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-seal-red" />
              </div>
              <div className="absolute bottom-0 left-0 w-20 h-20 z-10">
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-seal-red" />
              </div>
              <div className="absolute bottom-0 right-0 w-20 h-20 z-10">
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-seal-red" />
              </div>

              <div className="relative h-64">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale"
                />
                <button
                  onClick={() => setShowDetails(false)}
                  className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-seal-red transition-colors z-20"
                >
                  <FaTimes />
                </button>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink-dark to-transparent">
                  <h3 className="text-2xl font-bold text-paper-white">{project.title}</h3>
                  <p className="text-seal-red text-sm mt-1">{project.tagline}</p>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-300 leading-relaxed">{project.description}</p>
                
                <div className="mt-6">
                  <h4 className="text-paper-white font-semibold mb-3">Key Features</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                        <span className="w-1.5 h-1.5 bg-seal-red rounded-full flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3 mt-6 pt-6 border-t border-gray-800">
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-seal-red hover:bg-red-800 text-white font-medium rounded-lg transition-all" 
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.02 }}
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-700 hover:border-seal-red text-gray-300 font-medium rounded-lg transition-all" 
                  >
                    <FaGithub />
                    View Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function Projects() {
  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-4xl font-serif font-bold text-paper-white">THE BATTLES</h2>
        <div className="mt-4 flex items-center gap-4">
          <svg className="w-16 h-1" viewBox="0 0 100 4">
            <line x1="0" y1="2" x2="100" y2="2" stroke="#b91c1c" strokeWidth="2" />
          </svg>
          <span className="text-gray-500 text-sm tracking-widest uppercase">My Projects</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </div>
  )
}

