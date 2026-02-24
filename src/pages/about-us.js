import React from "react"
import { motion } from "framer-motion"

const About = () => {
  return (
    <section id="about" className="relative py-32 bg-white overflow-hidden">
      {/* Soft Neon Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-cyan-400/10 blur-[120px] -translate-x-1/2 rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold tracking-tight text-center mb-16 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          About FSGRID
        </motion.h2>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            bg-slate-50
            border border-slate-200
            rounded-3xl
            p-10
            mb-20
            shadow-sm
            hover:border-cyan-400
            hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
            transition-all duration-300
          "
        >
          <p className="text-slate-800 text-lg leading-relaxed mb-6 font-medium">
            FSGRID is a modern digital solutions company focused on building
            scalable software systems, premium web platforms, and
            high-performance applications. We combine cutting-edge technologies
            with clean design principles to deliver powerful digital
            experiences.
          </p>

          <p className="text-slate-700 leading-relaxed">
            Our approach blends engineering precision with creative innovation.
            From startups to enterprise clients, we design and develop systems
            that are built for growth, speed, and long-term stability.
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-3 gap-10 mb-20 text-center">
          {[
            { number: "4+", label: "Major Projects Delivered" },
            { number: "100%", label: "Client Satisfaction" },
            { number: "24/7", label: "Support & Maintenance" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="
                bg-white
                border border-slate-200
                rounded-2xl
                p-8
                shadow-sm
                hover:border-cyan-400
                hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
                transition-all duration-300
              "
            >
              <h3 className="text-4xl font-extrabold text-cyan-600 mb-2 drop-shadow-sm">
                {stat.number}
              </h3>
              <p className="text-slate-700 font-medium tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              bg-white
              border border-slate-200
              rounded-2xl
              p-8
              shadow-sm
              hover:border-cyan-400
              hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
              transition-all duration-300
            "
          >
            <h3 className="text-2xl font-bold text-slate-950 mb-4 tracking-tight">
              Our Mission
            </h3>
            <p className="text-slate-700 leading-relaxed">
              To empower businesses with scalable and future-ready digital
              systems that drive innovation and sustainable growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              bg-white
              border border-slate-200
              rounded-2xl
              p-8
              shadow-sm
              hover:border-purple-400
              hover:shadow-[0_0_30px_rgba(168,85,247,0.35)]
              transition-all duration-300
            "
          >
            <h3 className="text-2xl font-bold text-slate-950 mb-4 tracking-tight">
              Our Vision
            </h3>
            <p className="text-slate-700 leading-relaxed">
              To become a leading global technology partner known for
              innovation, performance-driven solutions, and exceptional digital
              craftsmanship.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
