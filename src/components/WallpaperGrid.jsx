import { motion } from 'framer-motion';
import { useState } from 'react';
import { Download, Heart, Share2, ZoomIn, Eye, Search } from 'lucide-react';

const wallpapers = [
  { id: 1, title: 'Anime Girl Special', category: 'Anime', resolution: '4K', url: '/img/Anime Girl-1.jpg' },
  { id: 2, title: 'Anime Girl', category: 'Anime', resolution: '4K', url: '/img/Anime girl.jpg' },
  { id: 3, title: 'Arthur Morgan', category: 'Gaming', resolution: '4K', url: '/img/Arthur Morgan.png' },
  { id: 4, title: 'Autumn Pathway', category: 'Nature', resolution: '4K', url: '/img/Autumn.png' },
  { id: 5, title: 'BMW M2 Edition', category: 'Cars', resolution: '4K', url: '/img/BMW M2.jpg' },
  { id: 6, title: 'BMW Series', category: 'Cars', resolution: '4K', url: '/img/BMW.jpg' },
  { id: 7, title: 'Mercedes Benz Luxe', category: 'Cars', resolution: '4K', url: '/img/Benz.png' },
  { id: 8, title: 'Berserk Guts', category: 'Anime', resolution: '4K', url: '/img/Berserk.jpg' },
  { id: 9, title: 'The Boys Group', category: 'Cine', resolution: '4K', url: '/img/Boys.png' },
  { id: 10, title: 'Chiron & Aventador', category: 'Cars', resolution: '8K', url: '/img/Chiron and Aventador.png' },
  { id: 11, title: 'Cute Portrait-1', category: 'People', resolution: '4K', url: '/img/Cute girl-1.jpg' },
  { id: 12, title: 'Cute Portrait-2', category: 'People', resolution: '4K', url: '/img/Cute girl-2.jpg' },
  { id: 13, title: 'Cute Portrait Focus', category: 'People', resolution: '4K', url: '/img/Cute girl.jpg' },
  { id: 14, title: 'Endministrator', category: 'Art', resolution: '4K', url: '/img/Endministrator.png' },
  { id: 15, title: 'Gasly & Kimi F1', category: 'Sports', resolution: '4K', url: '/img/Gasly and Kimi.png' },
  { id: 16, title: 'Giyu Tomioka', category: 'Anime', resolution: '4K', url: '/img/Giyu Tomioka.jpg' },
  { id: 17, title: 'Satoru Gojo', category: 'Anime', resolution: '4K', url: '/img/Gojo.png' },
  { id: 18, title: 'HDR Horizon', category: 'Nature', resolution: '8K', url: '/img/HRZ_FWST_PLM_SNST.png' },
  { id: 19, title: 'Herbe Rouge', category: 'Nature', resolution: '4K', url: '/img/Herbe Rouge.jpg' },
  { id: 20, title: 'Hunt Showdown', category: 'Gaming', resolution: '8K', url: '/img/Hunt Showdown.png' },
  { id: 21, title: 'Kratos GOW', category: 'Gaming', resolution: '4K', url: '/img/Kratos.jpg' },
  { id: 22, title: 'Lucyberry Art', category: 'Art', resolution: '4K', url: '/img/Lucyberry.png' },
  { id: 23, title: 'Monkey D. Luffy', category: 'Anime', resolution: '4K', url: '/img/Luffy.png' },
  { id: 24, title: 'Lancer Evolution VII', category: 'Cars', resolution: '4K', url: '/img/MITSUBISHI LANCER EVOLATION VII.jpg' },
  { id: 25, title: 'Mimi Portrait', category: 'People', resolution: '4K', url: '/img/Mimi.jpg' },
  { id: 26, title: 'NIKA Sun God', category: 'Anime', resolution: '4K', url: '/img/NIKA sun god.png' },
  { id: 27, title: 'Nissan GTR Black', category: 'Cars', resolution: '4K', url: '/img/Nissan GTR.jpg' },
  { id: 28, title: 'Nissan GTR Edition', category: 'Cars', resolution: '4K', url: '/img/Nissan GTR.png' },
  { id: 29, title: 'Obito Noel', category: 'Anime', resolution: '4K', url: '/img/OBITO NOEL.png' },
  { id: 30, title: 'Gear 5 Luffy', category: 'Anime', resolution: '4K', url: '/img/One Piece Gear 5 Luffy.jpeg' },
  { id: 31, title: 'Porsche 918 Spyder', category: 'Cars', resolution: '8K', url: '/img/PORSHE 918 SPYDER.png' },
  { id: 32, title: 'Rimac Nevera', category: 'Cars', resolution: '8K', url: '/img/RIMAC NEVERA.png' },
  { id: 33, title: 'Shree Krishna', category: 'Spiritual', resolution: '4K', url: '/img/SHREE KRISNA.png' },
  { id: 34, title: 'Vivid Sunset', category: 'Nature', resolution: '8K', url: '/img/SUNSET.png' },
  { id: 35, title: 'Sanemi Shinazugawa', category: 'Anime', resolution: '4K', url: '/img/Sanemi Shinazug.jpg' },
  { id: 36, title: 'Scorpion Mortal Kombat', category: 'Gaming', resolution: '4K', url: '/img/Scorpion.jpg' },
  { id: 37, title: 'Shinobu Kocho', category: 'Anime', resolution: '4K', url: '/img/Shinobu Kocho.jpg' },
  { id: 38, title: 'Tanjiro Kamado', category: 'Anime', resolution: '8K', url: '/img/Tanjiro Kamado.jpg' },
  { id: 39, title: 'They Call Her Witch', category: 'Art', resolution: '4K', url: '/img/They Call Her Witch.png' },
  { id: 40, title: 'Thor Odin-son', category: 'Cine', resolution: '4K', url: '/img/Thor.jpg' },
  { id: 41, title: 'Venom Symbiote', category: 'Cine', resolution: '4K', url: '/img/Venom.jpg' },
  { id: 42, title: 'Volvo Concept', category: 'Cars', resolution: '4K', url: '/img/Volvo.jpg' },
  { id: 43, title: 'War Is Hurtful', category: 'Art', resolution: '4K', url: '/img/War is hurtful.png' },
  { id: 44, title: 'Wuwa Cartethyia-1', category: 'Gaming', resolution: '4K', url: '/img/Wuthering Waves - Cartethyia-1.png' },
  { id: 45, title: 'Wuwa Cartethyia-Next', category: 'Gaming', resolution: '4K', url: '/img/Wuthering Waves - Cartethyia.png' },
  { id: 46, title: 'Wuwa Shorekeeper', category: 'Gaming', resolution: '4K', url: '/img/Wuthering Waves - Shorekeeper.png' },
  { id: 47, title: 'Wuthering Waves Duel', category: 'Gaming', resolution: '4K', url: '/img/Wuthering Waves Wuthering Waves.png' },
  { id: 48, title: 'Wuthering Waves Art', category: 'Gaming', resolution: '4K', url: '/img/Wuthering Waves.png' },
  { id: 49, title: 'Zenitsu Thunder-1', category: 'Anime', resolution: '4K', url: '/img/Zenitsu Agatsum.jpg' },
  { id: 50, title: 'Zenitsu Thunder-2', category: 'Anime', resolution: '4K', url: '/img/Zenitsu Agatsuma.jpg' },
  { id: 51, title: 'Cherry Blossom', category: 'Nature', resolution: '4K', url: '/img/cherry.jpg' },
  { id: 52, title: 'Corvette Stingray', category: 'Cars', resolution: '8K', url: '/img/corvette.png' },
  { id: 53, title: 'Dragon Rider', category: 'Fantasy', resolution: '4K', url: '/img/dargonrider.jpg' },
  { id: 54, title: 'Dark Mummy', category: 'Fantasy', resolution: '8K', url: '/img/dark mummy.jpg' },
  { id: 55, title: 'Demon Slayer WP1', category: 'Anime', resolution: '4K', url: '/img/demon-slayer-2-wp1.jpg' },
  { id: 56, title: 'Demon Slayer WP3', category: 'Anime', resolution: '4K', url: '/img/demon-slayer-2-wp3.jpg' },
  { id: 57, title: 'Demon Slayer WP8', category: 'Anime', resolution: '4K', url: '/img/demon-slayer-2-wp8.jpg' },
  { id: 58, title: 'K3 Logo Art', category: 'Logo', resolution: '4K', url: '/img/k3.png' },
  { id: 59, title: 'Karl Controller', category: 'Tech', resolution: '4K', url: '/img/karl CONTROLLER.jpg' },
  { id: 60, title: 'Luminous Moon', category: 'Nature', resolution: '4K', url: '/img/moon.jpg' },
  { id: 61, title: 'Night Landscape', category: 'Nature', resolution: '4K', url: '/img/night.jpg' },
  { id: 62, title: 'Renault Truck Edition', category: 'Cars', resolution: '4K', url: '/img/renault T.jpg' },
  { id: 63, title: 'Vasudev Krishna', category: 'Spiritual', resolution: '4K', url: '/img/vasudev krishna.png' },
  { id: 64, title: 'Victus Gaming', category: 'Tech', resolution: '4K', url: '/img/victus.jpeg' },
  { id: 65, title: 'Tropical Oasis', category: 'Nature', resolution: '4K', url: '/img/热带.jpeg' },
  { id: 66, title: 'Frieren Art', category: 'Anime', resolution: '4K', url: '/img/菲伦和修宝.jpg' },
  { id: 67, title: 'Saiyan Warrior-1', category: 'Anime', resolution: '8K', url: '/img/赛亚人-1.png' },
  { id: 68, title: 'Saiyan Warrior-2', category: 'Anime', resolution: '8K', url: '/img/赛亚人.png' },
];

export default function WallpaperGrid({ activeCategory, setActiveCategory }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWallpapers = wallpapers.filter(w => {
    const matchesCategory = activeCategory === 'All' || w.category === activeCategory;
    const matchesSearch = w.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filterOptions = ['All', 'Anime', 'Cars', 'Gaming', 'Nature'];

  return (
    <section id="featured" className="section-padding bg-secondary relative overflow-hidden" 
      style={{ padding: '100px 0', backgroundColor: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] z-0" 
        style={{ position: 'absolute', inset: 0, opacity: 0.03, pointerEvents: 'none', background: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16" 
          style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '64px', alignItems: 'flex-start' }}>
          <div>
            <span className="text-cyan-400 font-bold uppercase tracking-wider text-sm mb-2 block" 
              style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: 'bold', letterSpacing: '0.05em', marginBottom: '8px', display: 'block' }}>
              Handpicked Essentials
            </span>
            <h2 className="text-5xl font-black" style={{ fontSize: '3rem', fontWeight: '900', letterSpacing: '0.02em' }}>FEATURED SELECTIONS</h2>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Search Input */}
            <div className="relative group w-full md:w-64" style={{ position: 'relative' }}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-cyan-400 transition-colors" 
                size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Search wallpapers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-11 bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 text-sm focus:border-cyan-400/50 outline-none transition-all"
                style={{ width: '100%', height: '44px', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', paddingLeft: '48px', paddingRight: '16px', fontSize: '0.875rem', outline: 'none' }}
              />
            </div>

            <div className="flex gap-4 flex-wrap" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              {filterOptions.map(option => (
                <button 
                  key={option}
                  onClick={() => setActiveCategory(option)}
                  className={`btn px-6 transition-all ${activeCategory === option ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 24px' }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
          {filteredWallpapers.map((wall, index) => (
            <motion.div
              key={wall.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="group relative"
              style={{ position: 'relative' }}
            >
              <div className="aspect-[16/9] rounded-2xl overflow-hidden glass-card relative" 
                style={{ aspectRatio: '16/9', borderRadius: '16px', overflow: 'hidden', position: 'relative', border: '1px solid rgba(255,255,255,0.05)' }}>
                <img 
                  src={wall.url} 
                  alt={wall.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4"
                  style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', opacity: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', transition: 'opacity 0.3s ease' }}>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-cyan-400 text-black flex items-center justify-center shadow-lg"
                    style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Download size={20} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/20"
                    style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' }}
                  >
                    <Eye size={20} />
                  </motion.button>
                </div>

                <div className="absolute top-4 right-4" style={{ position: 'absolute', top: '16px', right: '16px' }}>
                  <span className="glass px-2 py-1 rounded-md text-[10px] font-bold text-white/80"
                    style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)' }}>
                    {wall.resolution}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between pointer-events-none" style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h3 className="text-lg font-bold group-hover:text-cyan-400 transition-colors" 
                    style={{ fontSize: '1.125rem', fontWeight: 'bold', transition: 'color 0.3s ease' }}>{wall.title}</h3>
                  <p className="text-secondary text-sm" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{wall.category}</p>
                </div>
                <button className="text-secondary/40 hover:text-red-500 transition-colors pointer-events-auto" style={{ color: 'rgba(160,160,160,0.4)', transition: 'color 0.3s ease' }}>
                  <Heart size={20} />
                </button>
              </div>

              {/* New Download Button at the bottom */}
              <motion.div 
                className="mt-4 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                style={{ marginTop: '16px' }}
              >
                <a 
                  href={wall.url} 
                  download 
                  className="btn btn-primary w-full flex justify-center items-center gap-2 py-3"
                  style={{ width: '100%', padding: '12px', display: 'flex', justifyContent: 'center', gap: '8px', fontSize: '0.9rem' }}
                >
                  <Download size={18} />
                  Download {wall.resolution}
                </a>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center" style={{ marginTop: '80px', textAlign: 'center' }}>
          <button className="btn btn-secondary px-12 py-4" style={{ padding: '16px 48px' }}>
            Browse All Wallpapers
          </button>
        </div>
      </div>
    </section>
  );
}
