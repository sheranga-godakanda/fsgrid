import React from "react"
import { motion } from "framer-motion"

const services = [
  {
    title: "Software Development",
    desc: "Custom scalable systems built for performance and long-term growth.",
  },
  {
    title: "Web Development",
    desc: "Modern responsive websites and web applications with premium UI.",
  },
  {
    title: "Application Development",
    desc: "High-performance mobile and desktop applications built with modern stacks.",
  },
  {
    title: "Graphic Design",
    desc: "Creative branding, UI/UX design and visual identity solutions.",
  },
]

const Services = () => {
  return (
    <section
      id="services"
      className="relative py-32 bg-slate-100 overflow-hidden"
    >
      <div className="absolute inset-0" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-400/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold tracking-tight text-center mb-20 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          Our Services
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              className="
                p-8
                rounded-2xl
                bg-white
                border border-slate-200
                shadow-sm
                transition-all duration-300
                hover:-translate-y-2
                hover:border-cyan-400
                hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
              "
            >
              <h3 className="text-2xl font-bold mb-4 text-slate-950 tracking-tight">
                {service.title}
              </h3>

              <p className="text-slate-700 leading-relaxed font-medium">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
