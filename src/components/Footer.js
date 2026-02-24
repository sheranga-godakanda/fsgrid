import React from "react"
import { motion } from "framer-motion"

const Footer = () => {
  return (
    <footer className="relative bg-slate-100 border-t border-slate-200 pt-20 pb-10 overflow-hidden">
      {/* Neon top line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60" />

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
            FSGRID
          </h2>
          <p className="text-slate-700 mt-4 leading-relaxed font-medium">
            We build scalable software, web applications and modern digital
            systems for businesses worldwide.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-slate-900 font-semibold mb-4">Navigation</h3>
          <ul className="space-y-3 text-slate-700 font-medium">
            <li>
              <a href="#" className="hover:text-cyan-500 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-cyan-500 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-cyan-500 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-500 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-slate-900 font-semibold mb-4">Projects</h3>
          <ul className="space-y-3 text-slate-700 font-medium">
            <li>
              <a
                href="https://pgmartin.lk"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-500 transition"
              >
                PG Martin LK
              </a>
            </li>
            <li>
              <a
                href="https://pgmartin.com.au"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-500 transition"
              >
                PG Martin AU
              </a>
            </li>
            <li>
              <a
                href="https://slteach.com/it/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-500 transition"
              >
                SL Teach IT
              </a>
            </li>
            <li>
              <a
                href="https://nicholascottage.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-500 transition"
              >
                Nicholas Cottage
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-slate-900 font-semibold mb-4">Connect</h3>
          <ul className="space-y-3 text-slate-700 font-medium">
            <li>
              <a href="#" className="hover:text-cyan-500 transition">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-500 transition">
                Facebook
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-500 transition">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-center text-slate-600 mt-16 text-sm font-medium"
      >
        © {new Date().getFullYear()} FSGRID. All rights reserved.
      </motion.div>
    </footer>
  )
}

export default Footer
