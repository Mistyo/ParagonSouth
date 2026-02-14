import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="py-20 border-t border-primary/10 bg-white dark:bg-background-dark transition-colors duration-500">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-primary rounded-sm rotate-45 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold -rotate-45 font-display">P</span>
              </div>
              <span className="text-lg font-extrabold tracking-tighter uppercase dark:text-white text-zinc-900 font-display">Paragon South</span>
            </div>
            <p className="text-zinc-500 text-xs tracking-widest mb-2">© 2024 PARAGON SOUTH.</p>
            <p className="text-zinc-500 text-xs">0303 874 3535 | paragonsouth@outlook.com</p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Connect</span>
              <a href="https://instagram.com/paragonsouth" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-400 text-sm hover:text-primary transition-colors">
                <Instagram size={14} /> Instagram
              </a>
              <a href="#" className="flex items-center gap-2 text-zinc-400 text-sm hover:text-primary transition-colors">
                <Linkedin size={14} /> LinkedIn
              </a>
              <a href="#" className="flex items-center gap-2 text-zinc-400 text-sm hover:text-primary transition-colors">
                <Twitter size={14} /> Twitter
              </a>
            </div>
            
            <div className="flex flex-col gap-4">
              <span className="text-primary text-[10px] font-bold uppercase tracking-widest">Explore</span>
              <a href="#artistry" onClick={(e) => handleScroll(e, '#artistry')} className="text-zinc-400 text-sm hover:text-primary transition-colors cursor-pointer">Artistry</a>
              <a href="#process" onClick={(e) => handleScroll(e, '#process')} className="text-zinc-400 text-sm hover:text-primary transition-colors cursor-pointer">Method</a>
              <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="text-zinc-400 text-sm hover:text-primary transition-colors cursor-pointer">Inquiry</a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 tracking-[0.3em] uppercase">
          <span>Designed with Precision</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;