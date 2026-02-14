import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Building2, MapPin, Smartphone, ShoppingBag, CreditCard, Camera, Image as ImageIcon } from 'lucide-react';

const Catalogue: React.FC = () => {
  return (
    <section id="catalogue" className="py-32 scroll-mt-28 bg-white dark:bg-[#0a0506] relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-6">Service Catalogue</h2>
          <h3 className="text-4xl md:text-5xl font-serif dark:text-white text-zinc-900 leading-tight">
            From Corner Cafes to <br /><span className="text-gradient-rose italic">Global Enterprises</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Cafe / Small Business Level */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative rounded-2xl overflow-hidden border border-primary/10 bg-zinc-50 dark:bg-surface hover:shadow-2xl transition-all duration-300"
          >
            <div className="p-8 md:p-12 relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Coffee size={24} />
              </div>
              <h4 className="text-2xl font-serif text-zinc-900 dark:text-white mb-4">The Local Essential</h4>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed text-sm">
                Perfect for Cafes, Salons, and Boutiques. We build functional, mobile-first experiences that drive foot traffic.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Digital Menu Integration
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  <span className="flex items-center gap-1">Google Maps Pin <MapPin size={12} /></span>
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  One-Tap WhatsApp Booking
                </li>
              </ul>

              <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl">
                 <img 
                    src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                    alt="Cafe Website Mockup" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="bg-white/90 backdrop-blur-sm text-zinc-900 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm shadow-lg">
                        Example: Rose Cafe
                    </span>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Premium Business Level */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="group relative rounded-2xl overflow-hidden border border-primary/10 bg-zinc-50 dark:bg-surface hover:shadow-2xl transition-all duration-300"
          >
            <div className="absolute top-0 right-0 p-4 z-20">
                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">Premium</span>
            </div>
            <div className="p-8 md:p-12 relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Building2 size={24} />
              </div>
              <h4 className="text-2xl font-serif text-zinc-900 dark:text-white mb-4">The Corporate Standard</h4>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed text-sm">
                For Serious Brands & Service Businesses. High-performance architecture with AI integration and lead generation focus.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  AI Chat Assistant (24/7)
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Advanced SEO & Analytics
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Multi-Page Motion Experience
                </li>
              </ul>

               <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl">
                 <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                    alt="Corporate Website Mockup" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="bg-white/90 backdrop-blur-sm text-zinc-900 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm shadow-lg">
                        Example: Nova Capital
                    </span>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* New: E-Commerce */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative rounded-2xl overflow-hidden border border-primary/10 bg-zinc-50 dark:bg-surface hover:shadow-2xl transition-all duration-300"
          >
            <div className="p-8 md:p-12 relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <ShoppingBag size={24} />
              </div>
              <h4 className="text-2xl font-serif text-zinc-900 dark:text-white mb-4">The Digital Storefront</h4>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed text-sm">
                Seamless E-commerce solutions for brands ready to sell globally. Secure payments, inventory management, and high conversion.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  <span className="flex items-center gap-1">Secure Payments <CreditCard size={12} /></span>
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Inventory Management System
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Cart Abandonment Recovery
                </li>
              </ul>

              <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl">
                 <img 
                    src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                    alt="E-commerce Mockup" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="bg-white/90 backdrop-blur-sm text-zinc-900 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm shadow-lg">
                        Example: Aura Clothing
                    </span>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* New: Portfolio */}
           <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative rounded-2xl overflow-hidden border border-primary/10 bg-zinc-50 dark:bg-surface hover:shadow-2xl transition-all duration-300"
          >
            <div className="p-8 md:p-12 relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Camera size={24} />
              </div>
              <h4 className="text-2xl font-serif text-zinc-900 dark:text-white mb-4">The Visionary Portfolio</h4>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed text-sm">
                For Photographers, Architects, and Artists. Minimalist galleries that let your work speak for itself with immersive transitions.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  <span className="flex items-center gap-1">High-Res Galleries <ImageIcon size={12} /></span>
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Client Proofing Area
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 text-xs shrink-0">✓</div>
                  Story-Driven Case Studies
                </li>
              </ul>

               <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-xl">
                 <img 
                    src="https://images.unsplash.com/photo-1545665277-59374995dd3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                    alt="Portfolio Mockup" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="bg-white/90 backdrop-blur-sm text-zinc-900 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-sm shadow-lg">
                        Example: Studio Lens
                    </span>
                 </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Catalogue;