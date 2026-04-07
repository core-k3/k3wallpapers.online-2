import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, Grid, List, Download, Heart, Eye } from 'lucide-react';
import WallpaperGrid from '../components/WallpaperGrid';

export default function Wallpapers() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary">
      <div className="container">
        {/* Header Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-cyan-400 font-mono tracking-[0.3em] text-[10px] uppercase font-bold"
            style={{ marginBottom: '16px', color: 'var(--accent-primary)', letterSpacing: '0.3em', fontSize: '10px' }}
          >
            K3 // STATIC ARCHIVE
          </motion.div>
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
            <div>
              <h1 className="text-7xl font-black mb-6 tracking-tight" style={{ fontSize: '5rem', fontWeight: '900', letterSpacing: '-0.02em' }}>
                ULTRA <span className="text-white/20">RESOLVE</span>
              </h1>
              <p className="text-white/40 max-w-xl text-lg font-medium leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.4)', maxWidth: '36rem' }}>
                A master collection of high-resolution architectural, automotive, and digital art stills.
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-secondary/40 text-xs font-bold uppercase tracking-widest bg-white/5 px-6 py-3 rounded-2xl border border-white/5">
              <span className="text-cyan-400">68 Total</span>
              <div className="w-[1px] h-3 bg-white/10" />
              <span>4K / 8K Ready</span>
            </div>
          </div>
        </div>

        {/* Integrated Grid Component */}
        <WallpaperGrid activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      </div>
    </div>
  );
}
