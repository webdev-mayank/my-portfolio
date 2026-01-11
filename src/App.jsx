import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Contact from "./components/Contact"
import Workspace from "./components/Workspace"
import Particles from "./components/Particles"
import { useEffect } from "react"

function CursorGlow() {
  useEffect(() => {
    const glow = document.getElementById("glow")

    const moveGlow = (e) => {
      if (!glow) return
      glow.style.left = `${e.clientX}px`
      glow.style.top = `${e.clientY}px`
    }

    window.addEventListener("mousemove", moveGlow)
    return () => window.removeEventListener("mousemove", moveGlow)
  }, [])

  return (
    <div
      id="glow"
      className="hidden md:block fixed pointer-events-none z-20
                 h-72 w-72 rounded-full blur-[100px]
                 bg-[radial-gradient(circle,rgba(108,99,255,0.35),transparent_70%)]
                 -translate-x-1/2 -translate-y-1/2"
    />
  )
}

function AppContent() {
  const location = useLocation()

  return (
    <>
      {/* 🎨 Background (bottom-most) */}
      <div className="fixed inset-0 z-0 bg-[#0b0f1a]" />

      {/* ✨ Particles (ONLY home) */}
      {location.pathname === "/" && (
        <div className="fixed inset-0 z-10 pointer-events-none">
          <Particles />
        </div>
      )}

      {/* 🔵 Cursor Glow */}
      <CursorGlow />

      {/* 🧭 Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* 📄 Pages */}
      <main className="relative z-30">
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contact />} />
          <Route path="/projects" element={<Workspace />} />
        </Routes>
      </main>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
