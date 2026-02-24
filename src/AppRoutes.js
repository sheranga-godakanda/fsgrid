import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import App from "./App"
import Services from "./components/Services"
import Projects from "./components/Projects"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import About from "./pages/about-us"

function HomePage() {
  return (
    <>
      <App />
      <Services />
      <Projects />
      <Contact />
    </>
  )
}

export default function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<About />} />
      </Routes>
      <Footer />
    </>
  )
}
