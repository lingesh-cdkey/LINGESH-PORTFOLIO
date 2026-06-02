import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DATA } from '../data';
import ThemeToggle from './ThemeToggle';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 ${
        scrolled ? 'py-4 bg-bg/80 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tighter text-text">
          <span className="text-brand">&lt;</span>
          <span>Lingesh</span>
          <span className="text-brand">/&gt;</span>
        </div>
        
        <div className="hidden lg:flex gap-10 items-center">
          {DATA.nav.map((item) => (
            <motion.a 
              key={item.name}
              href={item.href}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="text-[10px] font-bold tracking-[0.2em] text-text/40 hover:text-brand transition-colors relative group py-2"
            >
              {item.name}
              <motion.span 
                className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-brand group-hover:w-full transition-all duration-300"
              />
            </motion.a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <ThemeToggle />
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-text/5 text-text hover:bg-brand/10 hover:text-brand transition-all"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-surface border-b border-border p-8 lg:hidden flex flex-col gap-6 shadow-2xl"
          >
            {DATA.nav.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-display font-bold text-text/60 hover:text-brand transition-colors flex items-center justify-between group"
              >
                {item.name}
                <span className="text-brand opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}


