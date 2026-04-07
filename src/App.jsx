import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Livepapers from './pages/Livepapers';
import Wallpapers from './pages/Wallpapers';
import Footer from './components/Footer';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 🔗 Connection point to Backend Server
  useEffect(() => {
    axios.get("http://localhost:5000/api/users")
      .then(response => {
        console.log("🌟 CONNECTION SUCCESSFUL! Fetched from Backend:", response.data);
      })
      .catch(error => {
        console.error("❌ Failed to connect to Backend Server:", error.message);
      });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white selection:bg-cyan-400 selection:text-black"
      style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative' }}>

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-cyan-400 z-[2000] origin-left"
        style={{ scaleX, position: 'fixed', top: 0, left: 0, right: 0, height: '4px', backgroundColor: 'var(--accent-primary)', zIndex: 2000, originX: 0 }}
      />

      {/* Custom Cursor */}
      <motion.div
        className="fixed w-8 h-8 rounded-full border border-cyan-400/50 pointer-events-none z-[9999] hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.5 }}
        style={{ position: 'fixed', width: '32px', height: '32px', borderRadius: '50%', border: '1px solid rgba(0, 217, 255, 0.5)', pointerEvents: 'none', zIndex: 9999 }}
      />
      <motion.div
        className="fixed w-1.5 h-1.5 rounded-full bg-cyan-400 pointer-events-none z-[9999] hidden md:block"
        animate={{ x: mousePos.x - 3, y: mousePos.y - 3 }}
        transition={{ type: "spring", damping: 30, stiffness: 500, mass: 0.2 }}
        style={{ position: 'fixed', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', pointerEvents: 'none', zIndex: 9999 }}
      />

      {/* Dynamic Background Noise/Texture */}
      <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.03] select-none"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 1, opacity: 0.03, userSelect: 'none', backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />

      <Navbar />

      <Routes>
        <Route path="/" element={
          <Home
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        } />
        <Route path="/wallpapers" element={<Wallpapers />} />
        <Route path="/livepapers" element={<Livepapers />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
