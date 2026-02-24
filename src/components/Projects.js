import React from "react"
import { motion } from "framer-motion"

const projects = [
  {
    title: "PG Martin Sri Lanka",
    desc: "Corporate website and system solution for PG Martin Lanka operations.",
    url: "https://pgmartin.lk",
  },
  {
    title: "PG Martin Australia",
    desc: "E-commerce and business platform for Australian market expansion.",
    url: "https://pgmartin.com.au",
  },
  {
    title: "SL Teach IT Division",
    desc: "Educational platform for IT programs and student management.",
    url: "https://slteach.com/it/",
  },
  {
    title: "Nicholas Cottage",
    desc: "Modern hospitality website with booking and branding focus.",
    url: "https://nicholascottage.com",
  },
]

const Projects = () => {
  return (
    <section id="projects" className="relative py-32 bg-white overflow-hidden">
      {/* Soft Neon Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-400/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold tracking-tight text-center mb-20 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          Our Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="
                p-8
                rounded-2xl
                bg-white
                border border-slate-200
                shadow-sm
                transition-all duration-300
                hover:-translate-y-2
                hover:border-cyan-400
                hover:shadow-[0_0_35px_rgba(34,211,238,0.35)]
                cursor-pointer
                block
              "
            >
              <h3 className="text-2xl font-bold mb-4 text-slate-950 tracking-tight">
                {project.title}
              </h3>

              <p className="text-slate-700 leading-relaxed font-medium mb-6">
                {project.desc}
              </p>

              <span className="text-cyan-600 font-semibold tracking-wide">
                Visit Website →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
