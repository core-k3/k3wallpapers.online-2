import { motion } from 'framer-motion';
import { useState } from 'react';
import { Play, Download, Sparkles, Monitor, Tablet, Smartphone, Search, Filter } from 'lucide-react';

const livepapers = [
  { id: 1, title: 'Anime Serenity', url: '/video/anime-girl-holding-tea-outside.1920x1080.mp4', tags: ['Anime', 'Relax'] },
  { id: 2, title: 'Arlecchino Eyes', url: '/video/arlecchino-bloodbound-eyes.3840x2160.mp4', tags: ['Anime', '4K'] },
  { id: 3, title: 'Astroneon Drift', url: '/video/astroneon.3840x2160.mp4', tags: ['Future', 'Neon'] },
  { id: 4, title: 'Obsidian Noir', url: '/video/black-haired-girl.3840x2160.mp4', tags: ['Anime', 'Portrait'] },
  { id: 5, title: 'BMW M-Series Drift', url: '/video/bmw-carros-driving.3840x2160.mp4', tags: ['Cars', 'Action'] },
  { id: 6, title: 'Voidlit Fate', url: '/video/chisa-voidlit-touch-of-fate.3840x2160.mp4', tags: ['Fantasy', 'Art'] },
  { id: 7, title: 'Forgotten Soul', url: '/video/echoes-of-a-forgotten-soul.3840x2160.mp4', tags: ['Conceptual', 'Deep'] },
  { id: 8, title: 'Zoro Masterstroke', url: '/video/fearless-zoro.3840x2160.mp4', tags: ['One Piece', 'Epic'] },
  { id: 9, title: 'Elden Moon Rise', url: '/video/full-moon-elden-ring.3840x2160.mp4', tags: ['Gaming', 'Scenic'] },
  { id: 10, title: 'Tsushima Bloodfall', url: '/video/ghost-of-tsushima-bloodfall.3840x2160.mp4', tags: ['Gaming', 'Samurai'] },
  { id: 11, title: 'Winter Blossom', url: '/video/girl-in-winter.3840x2160.mp4', tags: ['Ambient', 'Nature'] },
  { id: 12, title: 'Dead Eyes Stare', url: '/video/girl-with-the-dead-eyes.3840x2160.mp4', tags: ['Anime', 'Gothic'] },
  { id: 13, title: 'Gojo Hollow Grace', url: '/video/gojo-satoru-hollow-grace.3840x2160.mp4', tags: ['JJK', 'Power'] },
  { id: 14, title: 'Starlit Smile', url: '/video/march-7th-starlit-smile.3840x2160.mp4', tags: ['HSR', 'Cute'] },
  { id: 15, title: 'Miles Morales NYC', url: '/video/marvel-spiderman-miles-morales.1920x1080.mp4', tags: ['Marvel', 'Spider'] },
  { id: 16, title: 'Nami Ocean Breeze', url: '/video/nami-ocean-breeze.3840x2160.mp4', tags: ['One Piece', 'Summer'] },
  { id: 17, title: 'Naruto Endless Sky', url: '/video/naruto-endless-sky.3840x2160.mp4', tags: ['Naruto', 'Zen'] },
  { id: 18, title: 'Pixel Bulbasaur', url: '/video/pixel-bulbasaur.3840x2160.mp4', tags: ['Pokemon', 'Retro'] },
  { id: 19, title: 'Purple Eyed Killer', url: '/video/purple-eyed-killer.3840x2160.mp4', tags: ['Villain', 'Dark'] },
  { id: 20, title: 'Qin Shi Huang ROR', url: '/video/qin-shi-huang-record-of-ragnarok.3840x2160.mp4', tags: ['Anime', 'King'] },
  { id: 21, title: 'Serious Portrait', url: '/video/serious-girl.3840x2160.mp4', tags: ['Anime', 'Focus'] },
  { id: 22, title: 'Peter Parker NYC', url: '/video/spiderman-peter-parker.1920x1080.mp4', tags: ['Marvel', 'Hero'] },
  { id: 23, title: 'Sakura Smile', url: '/video/starlit-sakura-smile.3840x2160.mp4', tags: ['Nature', 'Anime'] },
  { id: 24, title: 'Torn Mask Fate', url: '/video/torn-mask-of-fate.3840x2160.mp4', tags: ['Anime', 'Action'] },
  { id: 25, title: 'Yoru Dark Core', url: '/video/yoru-in-dark.3840x2160.mp4', tags: ['Valorant', 'Stealth'] },
  ...Array.from({ length: 36 }, (_, i) => ({
    id: 100 + i,
    title: `Motion Essence ${String(i + 1).padStart(2, '0')}`,
    url: `/video/${i + 1}.mp4`,
    tags: ['Premium', 'Motion']
  }))
];

export default function Livepapers() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLive = livepapers.filter(live => 
    live.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    live.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleDownload = (videoUrl, title) => {
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `${title.replace(/\s+/g, '_')}_K3PRO.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-primary">
      <div className="container">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-cyan-400 font-mono tracking-[0.3em] text-[10px] uppercase font-bold"
            style={{ marginBottom: '16px', color: 'var(--accent-primary)', letterSpacing: '0.3em', fontSize: '10px' }}
          >
            K3 // PRO MOTION
          </motion.div>
          <h1 className="text-7xl font-black mb-6 tracking-tight" style={{ fontSize: '5rem', fontWeight: '900', letterSpacing: '-0.02em' }}>
            EVOLVE <span className="text-white/20">MOTION</span>
          </h1>
          <p className="text-white/40 max-w-xl text-lg font-medium leading-relaxed mb-10" style={{ color: 'rgba(255, 255, 255, 0.4)', maxWidth: '36rem', marginBottom: '40px' }}>
            A curated selection of ultra-high fidelity motion backgrounds for premium setups.
          </p>

          <div className="relative max-w-md group" style={{ position: 'relative', maxWidth: '28rem' }}>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-cyan-400 transition-colors" 
              size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search by name or tag (e.g. 'Anime')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 text-base focus:border-cyan-400/50 outline-none transition-all placeholder:text-white/10"
              style={{ width: '100%', height: '56px', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', paddingLeft: '56px', paddingRight: '24px', fontSize: '1rem', outline: 'none' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '48px' }}>
          {filteredLive.map((live, i) => (
            <motion.div
              key={live.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden glass shadow-2xl"
              style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden' }}
            >
              {/* Video Preview */}
              <div className="aspect-video relative overflow-hidden" style={{ aspectRatio: '16/9', position: 'relative' }}>
                <video 
                  src={live.url} 
                  autoPlay={true}
                  loop={true}
                  muted={true}
                  playsInline={true}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                
                <div className="absolute top-4 right-4 flex gap-2" style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '8px' }}>
                  <span className="glass px-3 py-1 rounded-full text-[10px] font-bold text-white flex items-center gap-2"
                    style={{ padding: '4px 12px', borderRadius: '9999px', fontSize: '10px', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)' }}>
                    <Monitor size={12} /> 4K
                  </span>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-8 bg-gradient-to-b from-[#141414] to-[#0a0a0a]" style={{ padding: '32px', background: 'linear-gradient(to bottom, #141414, #0a0a0a)' }}>
                <div className="flex justify-between items-start mb-6" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{live.title}</h3>
                    <div className="flex gap-2" style={{ display: 'flex', gap: '8px' }}>
                      {live.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase font-bold text-secondary tracking-widest" style={{ color: 'var(--text-secondary)', letterSpacing: '0.1em' }}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDownload(live.url, live.title)}
                    className="w-12 h-12 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-lg shadow-cyan-400/20"
                    style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Download size={20} />
                  </motion.button>
                </div>

                <div className="flex items-center gap-6 text-secondary/60 text-xs font-mono" style={{ display: 'flex', alignItems: 'center', gap: '24px', color: 'rgba(160, 160, 160, 0.6)' }}>
                  <span className="flex items-center gap-1"><Monitor size={14} /> Desktop</span>
                  <span className="flex items-center gap-1"><Smartphone size={14} /> Android</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
