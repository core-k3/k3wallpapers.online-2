import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import WallpaperGrid from '../components/WallpaperGrid';
import { Sparkles, Download, Zap } from 'lucide-react';

export default function Home({ activeCategory, setActiveCategory }) {
  return (
    <main>
      <Hero />
      
      {/* Statistics/Trust Bar */}
      <div className="w-full bg-[#0d0d0d] py-12 border-y border-white/5" 
        style={{ width: '100%', backgroundColor: '#0d0d0d', padding: '48px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container flex flex-wrap justify-center md:justify-between items-center gap-12" 
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '48px' }}>
          <div className="text-center group" style={{ textAlign: 'center' }}>
            <div className="text-3xl font-black text-cyan-400 mb-1" style={{ fontSize: '1.875rem', fontWeight: '900', color: 'var(--accent-primary)', marginBottom: '4px' }}>10M+</div>
            <div className="text-xs font-bold uppercase tracking-widest text-secondary" style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>Downloads</div>
          </div>
          <div className="text-center group" style={{ textAlign: 'center' }}>
            <div className="text-3xl font-black text-white mb-1" style={{ fontSize: '1.875rem', fontWeight: '900', color: 'white', marginBottom: '4px' }}>4K/8K</div>
            <div className="text-xs font-bold uppercase tracking-widest text-secondary" style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>Resolution</div>
          </div>
          <div className="text-center group" style={{ textAlign: 'center' }}>
            <div className="text-3xl font-black text-white mb-1" style={{ fontSize: '1.875rem', fontWeight: '900', color: 'white', marginBottom: '4px' }}>500+</div>
            <div className="text-xs font-bold uppercase tracking-widest text-secondary" style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>Active Curators</div>
          </div>
          <div className="text-center group" style={{ textAlign: 'center' }}>
            <div className="text-3xl font-black text-cyan-400 mb-1" style={{ fontSize: '1.875rem', fontWeight: '900', color: 'var(--accent-primary)', marginBottom: '4px' }}>100%</div>
            <div className="text-xs font-bold uppercase tracking-widest text-secondary" style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>Creative Freedom</div>
          </div>
        </div>
      </div>

      <Categories activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <WallpaperGrid activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

    </main>
  );
}
