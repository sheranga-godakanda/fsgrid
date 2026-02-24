import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()

  const scrollToSection = (id) => {
    navigate("/")
    setTimeout(() => {
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/80 border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <motion.div
          onClick={() => scrollToSection("home")}
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer text-xl md:text-2xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
        >
          FSGRID
        </motion.div>

        <div className="flex items-center gap-8 text-sm font-medium text-slate-800">
          {/* About */}
          <Link
            to="/about-us"
            className="relative group hover:text-slate-950 transition-colors duration-300"
          >
            About Us
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
          </Link>

          {/* Services */}
          <button
            onClick={() => scrollToSection("services")}
            className="relative group hover:text-slate-950 transition-colors duration-300"
          >
            Services
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
          </button>

          {/* Projects */}
          <button
            onClick={() => scrollToSection("projects")}
            className="relative group hover:text-slate-950 transition-colors duration-300"
          >
            Projects
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
          </button>

          {/* Contact */}
          <button
            onClick={() => scrollToSection("contact")}
            className="relative group hover:text-slate-950 transition-colors duration-300"
          >
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
