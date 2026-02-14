import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px]"
        />
        <motion.div 
           animate={{ 
             scale: [1, 1.3, 1],
             opacity: [0.3, 0.6, 0.3],
             x: [-50, 50, -50]
           }}
           transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
           className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-rose-300/20 rounded-full blur-[100px]"
        />
        
        {/* Floating Shapes */}
        <motion.div
            animate={{ y: [-20, 20, -20] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} 
            className="absolute top-1/4 left-10 w-24 h-24 border border-primary/20 rounded-full hidden md:block"
        />
        <motion.div
            animate={{ y: [20, -20, 20] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} 
            className="absolute bottom-1/3 right-10 w-32 h-32 border border-primary/20 rounded-lg rotate-12 hidden md:block"
        />
      </div>

      <motion.div style={{ y, opacity }} className="container mx-auto px-6 relative z-10 text-center">
        
        {/* Friendly Trust Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-10 px-5 py-2 rounded-full bg-white/50 dark:bg-white/5 border border-primary/20 backdrop-blur-md shadow-sm hover:scale-105 transition-transform cursor-default"
        >
          <div className="bg-primary/20 p-1 rounded-full">
            <Star size={12} className="text-primary fill-primary" />
          </div>
          <span className="text-zinc-600 dark:text-zinc-300 text-xs font-bold tracking-widest uppercase">
            Start with $0 • Pay on Satisfaction
          </span>
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif max-w-6xl mx-auto leading-[1.1] text-zinc-900 dark:text-white mb-8">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="block mb-2 lg:mb-4"
          >
            Bespoke web architecture for
          </motion.span>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            className="inline-block relative px-6 py-1 mx-2 my-2 lg:my-0 group cursor-default"
          >
            <span className="relative z-10 text-zinc-900 dark:text-zinc-900 italic font-medium">industry leaders</span>
            <motion.span 
              className="absolute inset-0 bg-[#C5908E] -rotate-1 rounded-sm -z-0 origin-left shadow-lg group-hover:rotate-1 transition-transform duration-500"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: "circOut" }}
            />
          </motion.div>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="block lg:inline"
          >
             who demand distinction.
          </motion.span>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-10 text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed"
        >
          We engineer digital assets with intention. No templates, no shortcuts, and absolutely no AI-generated clutter. Just precision, hand-crafted code designed for performance and longevity.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-16 flex flex-col items-center gap-8"
        >
           <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="relative px-12 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-sm text-sm font-bold uppercase tracking-widest hover:translate-y-[-2px] hover:shadow-[0_15px_30px_-10px_rgba(197,144,142,0.4)] transition-all duration-300"
          >
            Start Your Project
          </a>
          
          <div className="flex items-center gap-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">
             <ShieldCheck size={18} className="text-primary" />
             <span className="tracking-wider">0% Advance Payment. 100% Satisfaction Guarantee.</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Down */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-300 dark:from-zinc-700 to-transparent mx-auto mb-2"></div>
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-400">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;