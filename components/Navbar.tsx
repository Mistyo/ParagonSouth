import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Catalogue', href: '#catalogue' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Artistry', href: '#artistry' },
    { name: 'Method', href: '#process' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-[#0a0506]/80 border-b border-primary/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-primary rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_rgba(197,144,142,0.5)]">
            <span className="text-white font-bold -rotate-45 font-display">P</span>
          </div>
          <span className="text-xl font-extrabold tracking-tighter uppercase dark:text-white text-zinc-900 font-display">
            Paragon <span className="text-primary">South</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] text-zinc-800 dark:text-zinc-400">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="hover:text-primary transition-colors duration-300 relative group cursor-pointer"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="bg-primary text-white px-6 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(197,144,142,0.4)] hover:-translate-y-0.5 transform duration-300 cursor-pointer"
          >
            Start Project
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
           <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors text-zinc-800 dark:text-zinc-200"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="text-zinc-800 dark:text-white p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-background-dark border-b border-primary/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6 text-center text-sm font-bold uppercase tracking-widest">
               {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="text-zinc-800 dark:text-zinc-400 hover:text-primary transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
               <a 
                  href="#contact"
                  onClick={(e) => handleScroll(e, '#contact')}
                  className="bg-primary text-white px-6 py-3 rounded-sm hover:shadow-[0_0_20px_rgba(197,144,142,0.4)] cursor-pointer"
                >
                Start Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;