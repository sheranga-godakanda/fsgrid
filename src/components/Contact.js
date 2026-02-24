import React from "react"
import { motion } from "framer-motion"

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-32 bg-slate-100 overflow-hidden"
    >
      {/* Soft Neon Accent */}
      <div className="absolute inset-0 " />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-400/10 blur-[120px] rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-extrabold tracking-tight text-center mb-16 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          Contact Us
        </motion.h2>

        <motion.form
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            bg-white
            border border-slate-200
            rounded-3xl
            p-10
            space-y-6
            shadow-sm
            hover:border-cyan-400
            hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
            transition-all duration-300
          "
        >
          {/* Name */}
          <div>
            <label className="block text-slate-800 font-medium mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="
                w-full px-5 py-3 rounded-xl
                bg-slate-50
                border border-slate-200
                text-slate-900
                focus:outline-none
                focus:border-cyan-400
                focus:ring-2 focus:ring-cyan-200
                transition-all duration-300
              "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-slate-800 font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="
                w-full px-5 py-3 rounded-xl
                bg-slate-50
                border border-slate-200
                text-slate-900
                focus:outline-none
                focus:border-cyan-400
                focus:ring-2 focus:ring-cyan-200
                transition-all duration-300
              "
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-slate-800 font-medium mb-2">
              Contact Number
            </label>
            <input
              type="tel"
              placeholder="Enter your contact number"
              className="
                w-full px-5 py-3 rounded-xl
                bg-slate-50
                border border-slate-200
                text-slate-900
                focus:outline-none
                focus:border-cyan-400
                focus:ring-2 focus:ring-cyan-200
                transition-all duration-300
              "
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-slate-800 font-medium mb-2">
              Message
            </label>
            <textarea
              rows="5"
              placeholder="Tell us about your project..."
              className="
                w-full px-5 py-3 rounded-xl
                bg-slate-50
                border border-slate-200
                text-slate-900
                resize-none
                focus:outline-none
                focus:border-cyan-400
                focus:ring-2 focus:ring-cyan-200
                transition-all duration-300
              "
            />
          </div>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            type="submit"
            className="
              w-full py-3 rounded-full
              bg-white
              border-2 border-cyan-500
              text-slate-900 font-semibold
              shadow-[0_0_15px_rgba(34,211,238,0.4)]
              hover:shadow-[0_0_30px_rgba(34,211,238,0.7)]
              hover:border-cyan-400
              transition-all duration-300
            "
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}

export default Contact
