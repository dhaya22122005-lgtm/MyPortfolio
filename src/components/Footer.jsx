import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaScroll } from 'react-icons/fa'

export default function Footer(){
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com/dhaya22122005-lgtm', label: 'GitHub' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/dhayanandh-a-2954a2290', label: 'LinkedIn' },
    { icon: <FaEnvelope />, href: 'mailto:dhaya22122005@gmail.com', label: 'Email' }
  ]

  const footerLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="relative border-t border-ink-gray">
      <div className="bg-ink-black py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Logo and description */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl font-serif text-seal-red">功夫</span>
              </div>
              <h4 className="text-lg font-bold text-rice-white font-serif">Dhayanandh</h4>
              <p className="text-sm text-faded-ink mt-1">Full Stack Developer | React & Spring Boot</p>
            </div>

            {/* Navigation links */}
            <div className="flex justify-center">
              <nav className="flex flex-wrap justify-center gap-6">
                {footerLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.href}
                    className="text-sm text-faded-ink hover:text-seal-red transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            {/* Social links */}
            <div className="flex justify-center md:justify-end gap-4">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={idx}
                  whileHover={{ scale: 1.1, y: -3 }}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 bg-ink-charcoal border border-ink-gray hover:bg-seal-red hover:border-seal-red rounded-lg flex items-center justify-center text-faded-ink hover:text-white transition-all duration-200"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Decorative divider */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-seal-red/50" />
            <FaScroll className="text-seal-red/50" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-seal-red/50" />
          </div>

          <div className="mt-8 pt-8 border-t border-ink-gray">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-faded-ink">
                © {currentYear} Dhayanandh. All rights reserved.
              </p>
              <p className="text-sm text-faded-ink flex items-center gap-1">
                Crafted with <span className="text-seal-red"><FaHeart /></span> using <span className="text-rice-white">React</span> & <span className="text-seal-red">Tailwind</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

