import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, PlaySquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0A0A0C]" 
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px', position: 'relative', overflow: 'hidden', backgroundColor: '#0A0A0C' }}>
      
      {/* Background Glowing Ring effect */}
      <div className="absolute inset-0 z-0 flex items-center justify-center md:justify-end pointer-events-none" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', pointerEvents: 'none', zIndex: 0 }}>
        <motion.div 
          animate={{ scale: [1, 1.02, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full mr-[-20%] md:mr-10"
          style={{ width: '80vw', height: '80vw', maxWidth: '800px', maxHeight: '800px', borderRadius: '50%', border: '4px solid transparent', background: 'linear-gradient(#0A0A0C, #0A0A0C) padding-box, linear-gradient(135deg, #00D9FF 0%, #D946EF 100%) border-box', boxShadow: '0 0 100px rgba(0, 217, 255, 0.4), inset 0 0 100px rgba(217, 70, 239, 0.2)', opacity: 0.8 }}
        />
        <div className="absolute inset-0 bg-[#0A0A0C]/50 backdrop-blur-[2px]" style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(10, 10, 12, 0.5)', backdropFilter: 'blur(2px)' }} />
      </div>

      <div className="container relative z-10 px-6 max-w-7xl mx-auto" style={{ position: 'relative', zIndex: 10, padding: '0 24px', maxWidth: '1280px', margin: '0 auto', width: '100%' }}>
        <div className="max-w-2xl" style={{ maxWidth: '42rem' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-[56px] font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500"
            style={{ fontSize: 'clamp(3rem, 6vw, 3.5rem)', fontWeight: '900', lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-0.02em', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundImage: 'linear-gradient(to right, #00D9FF, #D946EF)' }}
          >
            Discover Premium Wallpapers
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[17px] text-white/90 mb-8 max-w-lg font-medium"
            style={{ fontSize: '17px', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '32px', maxWidth: '32rem', lineHeight: '1.6' }}
          >
            Curated HD & 4K wallpapers for desktop, mobile, and tablet. Free to download — no signup required.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 md:gap-6 mb-10 text-[13px] font-semibold text-white/80"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '40px', fontSize: '13px', fontWeight: '600', color: 'rgba(255,255,255,0.8)' }}
          >
            <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-cyan-400" /> 100% Free
            </div>
            <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-cyan-400" /> HD & 4K
            </div>
            <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-cyan-400" /> No Signup
            </div>
            <div className="flex items-center gap-2" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={16} className="text-cyan-400" /> Instant Download
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}
          >
            <Link to="/wallpapers" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[14px] text-white font-bold transition-all hover:opacity-90 hover:scale-105"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '14px', fontWeight: '700', color: 'white', background: 'linear-gradient(to right, #00D9FF, #D946EF)', boxShadow: '0 10px 30px -10px rgba(217, 70, 239, 0.4)' }}>
              Explore wallpapers <ArrowRight size={18} strokeWidth={2.5} />
            </Link>
            
            <Link to="/livepapers" className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-[14px] text-white font-bold bg-[#0A0A0C] border border-cyan-400 hover:bg-cyan-400/10 transition-all hover:scale-105"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '14px', fontWeight: '700', color: 'white', backgroundColor: '#0A0A0C', border: '1px solid #00D9FF' }}>
              Explore Live Wallpapers <PlaySquare size={16} strokeWidth={2.5} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
