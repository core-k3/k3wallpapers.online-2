import { Instagram, Twitter, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="about" className="pt-20 pb-20 bg-[#050505] border-t border-white/5 font-sans" 
      style={{ paddingTop: '80px', paddingBottom: '80px', backgroundColor: '#050505', borderTop: '1px solid rgba(255,255,255,0.05)', fontFamily: 'sans-serif' }}>
      
      <div className="container max-w-7xl mx-auto px-6" style={{ padding: '0 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8" 
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          
          {/* Column 1 */}
          <div className="col-span-1">
            <h2 className="text-[22px] font-black tracking-tight text-white mb-6" 
              style={{ fontSize: '22px', fontWeight: '900', color: 'white', marginBottom: '24px', letterSpacing: '-0.02em' }}>
              K3 WALLPAPERS
            </h2>
            <p className="text-white/80 text-[15px] font-medium leading-[1.6] mb-8 pr-4 md:pr-12" 
              style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', fontWeight: '500', lineHeight: '1.6', marginBottom: '32px' }}>
              Premium HD & 4K wallpapers for desktop, mobile, and tablet. Free for personal use.
            </p>
            <div className="flex gap-4" style={{ display: 'flex', gap: '16px' }}>
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-[#081216] flex items-center justify-center border border-[#112a3d] hover:border-cyan-400 transition-colors group"
                  style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#081216', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #112a3d' }}>
                  <Icon size={18} className="text-[#00D9FF]" style={{ color: '#00D9FF' }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2 */}
          <div className="col-span-1 md:pl-16">
            <h3 className="text-[18px] font-bold text-white mb-6" 
              style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '24px' }}>
              Quick Links
            </h3>
            <ul className="flex flex-col gap-4 text-white/80 text-[15px] font-medium" 
              style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'rgba(255,255,255,0.8)', fontSize: '15px', fontWeight: '500' }}>
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/#categories" className="hover:text-white transition-colors">Categories</Link></li>
              <li><Link to="/#featured" className="hover:text-white transition-colors">Featured</Link></li>
              <li><Link to="/livepapers" className="hover:text-white transition-colors">Live Wallpapers</Link></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-span-1 md:pl-12">
            <h3 className="text-[18px] font-bold text-white mb-6" 
              style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '24px' }}>
              Legal
            </h3>
            <ul className="flex flex-col gap-4 text-white/80 text-[15px] font-medium" 
              style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'rgba(255,255,255,0.8)', fontSize: '15px', fontWeight: '500' }}>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}
