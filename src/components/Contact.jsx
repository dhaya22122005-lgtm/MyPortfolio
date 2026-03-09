import React from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'

const contactInfo = [
  { 
    icon: <FaEnvelope />, 
    label: 'Email', 
    value: 'dhaya22122005@gmail.com',
    href: 'mailto:dhaya22122005@gmail.com'
  },
  { 
    icon: <FaGithub />, 
    label: 'GitHub', 
    value: 'dhaya22122005-lgtm',
    href: 'https://github.com/dhaya22122005-lgtm'
  },
  { 
    icon: <FaLinkedin />, 
    label: 'LinkedIn', 
    value: 'dhayanandh-a',
    href: 'https://www.linkedin.com/in/dhayanandh-a-2954a2290'
  },
  { 
    icon: <FaMapMarkerAlt />, 
    label: 'Location', 
    value: 'India',
    href: null
  }
]

export default function Contact() {
  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-4xl font-serif font-bold text-paper-white">FINAL SCROLL</h2>
        <div className="mt-4 flex items-center gap-4">
          <svg className="w-16 h-1" viewBox="0 0 100 4">
            <line x1="0" y1="2" x2="100" y2="2" stroke="#b91c1c" strokeWidth="2" />
          </svg>
          <span className="text-gray-500 text-sm tracking-widest uppercase">Get In Touch</span>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-gray-400 mb-10 max-w-xl text-lg"
      >
        Let's build something powerful together.
      </motion.p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="p-8 bg-ink-dark border border-gray-800 rounded-xl relative overflow-hidden group"
        >
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 w-16 h-16">
            <div className="absolute top-3 left-3 w-4 h-4 border-l-2 border-t-2 border-seal-red opacity-50" />
          </div>
          <div className="absolute bottom-0 right-0 w-16 h-16">
            <div className="absolute bottom-3 right-3 w-4 h-4 border-r-2 border-b-2 border-seal-red opacity-50" />
          </div>
          
          <h3 className="text-xl font-semibold text-paper-white mb-6">Contact Information</h3>
          
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <motion.div 
                key={index}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 group/item"
              >
                <div className="w-12 h-12 bg-seal-red/10 rounded-lg flex items-center justify-center text-seal-red group-hover/item:bg-seal-red group-hover/item:text-white transition-all duration-300">
                  {info.icon}
                </div>
                <div>
                  <p className="text-xs text-gray-500">{info.label}</p>
                  {info.href ? (
                    <a 
                      href={info.href} 
                      target="_blank"
                      rel="noreferrer"
                      className="text-gray-300 hover:text-seal-red transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-300">{info.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800">
            <p className="text-sm text-gray-500 mb-4">Connect with me</p>
            <div className="flex gap-3">
              {contactInfo.slice(1, 3).map((social, index) => (
                <motion.a
                  key={index}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -3,
                    boxShadow: "0 10px 20px rgba(181, 28, 28, 0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 border border-gray-700 hover:border-seal-red"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
              <motion.a
                whileHover={{ 
                  scale: 1.1, 
                  y: -3,
                  boxShadow: "0 10px 20px rgba(181, 28, 28, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                href={contactInfo[0].href}
                className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200 border border-gray-700 hover:border-seal-red"
                title="Email"
              >
                <FaPaperPlane />
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="p-8 bg-ink-dark border border-gray-800 rounded-xl flex flex-col items-center justify-center text-center relative overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-seal-red rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-seal-red rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-seal-red rounded-full" />
          </div>
          
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-20 h-20 bg-seal-red/10 rounded-full flex items-center justify-center mb-6 relative"
          >
            <FaPaperPlane className="w-8 h-8 text-seal-red" />
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-seal-red animate-ping opacity-20" />
          </motion.div>
          
          <h3 className="text-xl font-semibold text-paper-white mb-3 relative z-10">Let's Work Together</h3>
          <p className="text-gray-400 mb-6 relative z-10">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
          <motion.a
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 30px rgba(181, 28, 28, 0.5)"
            }}
            whileTap={{ scale: 0.95 }}
            href="mailto:dhaya22122005@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-seal-red hover:bg-red-800 text-white font-semibold rounded-lg transition-all relative z-10"
          >
            <FaPaperPlane />
            Send Message
          </motion.a>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-16 pt-8 border-t border-gray-800 text-center relative"
      >
        {/* Decorative element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-ink-black px-2">
          <div className="w-1 h-1 bg-seal-red rounded-full mx-auto" />
        </div>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Dhayanandh. All rights reserved.
        </p>
      </motion.footer>
    </div>
  )
}

