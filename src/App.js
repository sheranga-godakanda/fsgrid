import { motion, useAnimation } from "framer-motion"
import { useEffect } from "react"

function App() {
  const outlineControls = useAnimation()

  useEffect(() => {
    const runAnimation = async () => {
      await outlineControls.start({
        opacity: [0, 1, 1, 0],
        transition: {
          duration: 2,
          times: [0, 0.2, 0.8, 1],
          ease: "easeInOut",
        },
      })
    }

    runAnimation()

    const interval = setInterval(runAnimation, 5000)
    return () => clearInterval(interval)
  }, [outlineControls])

  return (
    <div
      id="home"
      className="min-h-screen bg-white text-gray-500 flex flex-col items-center justify-center text-center px-6 overflow-hidden relative"
    >
      <div className="relative">
        {/* Outline Layer */}
        <motion.h1
          animate={outlineControls}
          initial={{ opacity: 0 }}
          className="
            absolute inset-0
            text-[120px] md:text-[200px]
            font-extrabold tracking-tight
            text-transparent
            [-webkit-text-stroke:2px_#22d3ee]
            pointer-events-none
          "
        >
          FSGRID
        </motion.h1>

        {/* Main Gradient Text */}
        <motion.h1
          initial={{ y: -250, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 2.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            text-[120px] md:text-[200px]
            font-extrabold tracking-tight
            bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
            text-transparent bg-clip-text
          "
        >
          FSGRID
        </motion.h1>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-2 text-gray-500 max-w-xl text-lg"
      >
        We build scalable software, web applications and modern digital systems.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1 }}
        whileHover={{ scale: 1.05 }}
        className="
          mt-8 px-8 py-3 bg-black text-white rounded-full
          border-2 border-cyan-400 relative overflow-hidden
          transition-all duration-300
          shadow-[0_0_15px_rgba(34,211,238,0.6)]
          hover:shadow-[0_0_30px_rgba(34,211,238,1)]
          hover:border-cyan-300
        "
      >
        Start a Project
      </motion.button>
    </div>
  )
}

export default App
