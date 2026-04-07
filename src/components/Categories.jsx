import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Car, Gamepad2, Ghost, Palmtree } from 'lucide-react';

const categories = [
  { 
    id: 1, 
    name: 'Anime', 
    count: '25+ Items', 
    icon: Ghost, 
    img: '/img/Luffy.png',
    color: 'from-orange-500/20 to-red-500/20'
  },
  { 
    id: 2, 
    name: 'Cars', 
    count: '15+ Items', 
    icon: Car, 
    img: '/img/PORSHE 918 SPYDER.png',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  { 
    id: 3, 
    name: 'Gaming', 
    count: '12+ Items', 
    icon: Gamepad2, 
    img: '/img/Arthur Morgan.png',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  { 
    id: 4, 
    name: 'Nature', 
    count: '10+ Items', 
    icon: Palmtree, 
    img: '/img/SUNSET.png',
    color: 'from-emerald-500/20 to-teal-500/20'
  },
];

export default function Categories({ activeCategory, setActiveCategory }) {
  const scrollToGrid = () => {
    document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="categories" className="py-24 bg-primary relative overflow-hidden" 
      style={{ padding: '96px 0', backgroundColor: 'var(--bg-primary)', position: 'relative', overflow: 'hidden' }}>
      
      <div className="container relative z-10">
        <div className="flex flex-col items-center text-center mb-16" style={{ marginBottom: '64px' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 mb-4 text-cyan-400"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--accent-primary)' }}
          >
            <Sparkles size={18} />
            <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Discovery Portals</span>
          </motion.div>
          <h2 className="text-5xl font-black mb-6" style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '0.02em' }}>EXPLORE BY GENRE</h2>
          <p className="text-secondary max-w-xl mx-auto" style={{ color: 'var(--text-secondary)', maxWidth: '36rem', margin: '0 auto' }}>
            Find the perfect aesthetic for your setup by browsing our meticulously curated collections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              onClick={() => {
                setActiveCategory(cat.name);
                scrollToGrid();
              }}
              className={`group relative h-[400px] rounded-[32px] overflow-hidden cursor-pointer shadow-2xl border-2 transition-all ${activeCategory === cat.name ? 'border-cyan-400' : 'border-transparent'}`}
              style={{ position: 'relative', height: '400px', borderRadius: '32px', overflow: 'hidden', cursor: 'pointer' }}
            >
              <img 
                src={cat.img} 
                alt={cat.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-2"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
              
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-40 group-hover:opacity-60 transition-opacity`} 
                style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom right, rgba(0,0,0,0.4), rgba(0,0,0,0.8))' }} />

              <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end" style={{ position: 'absolute', inset: '0', padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)' }}>
                <div className="flex items-center gap-3 mb-2" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all"
                    style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <cat.icon size={20} />
                  </div>
                  <span className="text-white/60 text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>{cat.count}</span>
                </div>
                
                <h3 className="text-3xl font-black text-white mb-4 transition-transform group-hover:translate-x-2" style={{ fontSize: '2rem', fontWeight: '900', color: 'white', marginBottom: '16px' }}>{cat.name}</h3>
                
                <button className="flex items-center gap-2 text-cyan-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 0, display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)', fontSize: '0.875rem' }}>
                  Explore Collection <ArrowRight size={16} />
                </button>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute top-6 right-6 w-12 h-12 glass rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all rotate-12 group-hover:rotate-0"
                style={{ position: 'absolute', top: '24px', right: '24px', opacity: 0, width: '48px', height: '48px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={20} className="text-cyan-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
