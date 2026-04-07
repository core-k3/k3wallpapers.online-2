import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket, Sparkles, TrendingUp, Grid, Info } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: '/', icon: Rocket },
    { name: 'Wallpapers', to: '/wallpapers', icon: Grid },
    { name: 'Livepapers', to: '/livepapers', icon: Sparkles },
    { name: 'Categories', to: '/#categories', icon: Grid },
    { name: 'About', to: '#about', icon: Info },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-[1000] py-4 transition-all duration-300 ${isScrolled ? 'glass' : ''}`}
      style={{
        paddingTop: isScrolled ? '12px' : '24px',
        paddingBottom: isScrolled ? '12px' : '24px',
        borderBottom: isScrolled ? '1px solid var(--glass-border)' : 'none',
      }}
    >
      <div className="container flex items-center justify-between" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" className="flex items-center gap-2 group" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.div
            whileHover={{ rotate: 180 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center p-2"
            style={{ 
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              color: '#000',
              borderRadius: '12px',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Sparkles size={24} />
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '-0.02em', fontWeight: '900' }}>K3</span>
            <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-[0.2em]" style={{ fontSize: '0.65rem', fontWeight: 'bold', color: 'var(--accent-primary)', letterSpacing: '0.2em' }}>PRO</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          <ul className="flex items-center gap-6" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.to.startsWith('/#') || link.to.startsWith('#') ? (
                  <a
                    href={link.to}
                    className="relative text-sm font-medium text-secondary hover:text-white transition-colors py-2"
                    style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
                  >
                    {link.name}
                    <motion.div
                      className="absolute bottom-0 left-0 h-[2px] bg-cyan-400"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                      style={{ position: 'absolute', height: '2px', backgroundColor: 'var(--accent-primary)', bottom: '-2px' }}
                    />
                  </a>
                ) : (
                  <Link
                    to={link.to}
                    className="relative text-sm font-medium text-secondary hover:text-white transition-colors py-2"
                    style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}
                  >
                    {link.name}
                    <motion.div
                      className="absolute bottom-0 left-0 h-[2px] bg-cyan-400"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                      style={{ position: 'absolute', height: '2px', backgroundColor: 'var(--accent-primary)', bottom: '-2px' }}
                    />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{ display: 'block' }}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass overflow-hidden"
            style={{ width: '100%', borderTop: '1px solid var(--glass-border)' }}
          >
            <ul className="container py-8 flex flex-col gap-6" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {navLinks.map((link) => (
                <li key={link.name} onClick={() => setIsMobileMenuOpen(false)}>
                  {link.to.startsWith('/#') || link.to.startsWith('#') ? (
                    <a href={link.to} className="flex items-center gap-4 text-lg font-medium" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <link.icon size={20} className="text-cyan-400" />
                      {link.name}
                    </a>
                  ) : (
                    <Link to={link.to} className="flex items-center gap-4 text-lg font-medium" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <link.icon size={20} className="text-cyan-400" />
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
              <li className="pt-4">
                <button className="btn btn-primary w-full" style={{ width: '100%', justifyContent: 'center' }}>
                  Explore Now
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
