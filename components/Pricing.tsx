import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, ShieldCheck, Globe, Info, ArrowRight } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 scroll-mt-28 bg-background-light dark:bg-background-dark relative overflow-hidden transition-colors duration-500">
       <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 backdrop-blur-sm">
            <ShieldCheck size={14} className="text-primary" />
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-[10px]">
                Risk-Free Commitment
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif dark:text-white text-zinc-900 mb-6">
            Transparent Investment. <br />
            <span className="text-gradient-rose italic">Unmatched Returns.</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
            We believe in our work. That's why you don't pay a penny until you see the results and love them.
          </p>
        </motion.div>

        {/* Main Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Starter */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-surface/50 p-8 rounded-2xl flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-primary/30"
          >
            <div className="mb-8">
               <div className="flex justify-between items-start mb-4">
                 <h3 className="text-xl font-bold uppercase tracking-widest text-zinc-500">Starter</h3>
                 <div className="bg-zinc-100 dark:bg-white/5 p-2 rounded-full text-zinc-400 group-hover:text-primary transition-colors">
                   <Zap size={16} />
                 </div>
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Starting From</span>
                 <div className="flex items-baseline gap-1">
                   <span className="text-sm text-zinc-500">Rs.</span>
                   <span className="text-4xl font-serif text-zinc-900 dark:text-white">3,000</span>
                 </div>
                 <span className="text-xs text-zinc-400 mt-1 italic">+ domain fees*</span>
               </div>
               <p className="text-xs text-primary mt-4 font-bold tracking-wider flex items-center gap-1 bg-primary/5 py-2 px-3 rounded-lg w-fit">
                 <ShieldCheck size={12} /> PAY AFTER SATISFIED
               </p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow border-t border-zinc-100 dark:border-zinc-800/50 pt-6">
               {[
                 "2-Page Minimum Website",
                 "Home + Contact/About Page",
                 "Mobile-Friendly Design",
                 "WhatsApp & Call Button",
                 "Fast Loading Speed",
                 "Basic Google Visibility",
                 "1 Year Free Maintenance"
               ].map((feature, i) => (
                 <li key={i} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                   <Check size={14} className="text-primary shrink-0" /> {feature}
                 </li>
               ))}
            </ul>

             <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 mt-auto">
               <a href="#contact" className="group/btn flex items-center justify-center gap-2 w-full py-4 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white hover:border-primary hover:text-primary transition-all text-xs font-bold uppercase tracking-widest rounded-sm">
                 Select Starter <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
               </a>
            </div>
          </motion.div>

          {/* Business */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -10 }}
            className="group border border-primary/40 bg-white dark:bg-surface p-8 rounded-2xl flex flex-col relative transform md:-translate-y-4 shadow-2xl z-10"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
              Most Popular
            </div>
            <div className="mb-8">
               <div className="flex justify-between items-start mb-4">
                 <h3 className="text-xl font-bold uppercase tracking-widest text-primary">Business</h3>
                 <div className="bg-primary/10 p-2 rounded-full text-primary">
                   <Star size={16} />
                 </div>
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-primary/80 uppercase tracking-widest font-bold mb-1">Starting From</span>
                 <div className="flex items-baseline gap-1">
                   <span className="text-sm text-zinc-500">Rs.</span>
                   <span className="text-4xl font-serif text-zinc-900 dark:text-white">10,000</span>
                 </div>
                 <span className="text-xs text-zinc-400 mt-1 italic">+ domain fees*</span>
               </div>
               <p className="text-xs text-white mt-4 font-bold tracking-wider flex items-center gap-1 bg-primary py-2 px-3 rounded-lg w-fit shadow-md">
                 <ShieldCheck size={12} /> PAY AFTER SATISFIED
               </p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow border-t border-primary/10 pt-6">
               {[
                 "3–5 Page Website",
                 "Services / Products Section",
                 "About + Contact Page",
                 "WhatsApp, Email & Map Integration",
                 "Improved SEO Setup",
                 "Better Performance & Design",
                 "1 Year Free Maintenance"
               ].map((feature, i) => (
                 <li key={i} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                   <div className="bg-primary/10 rounded-full p-0.5"><Check size={12} className="text-primary shrink-0" /></div> {feature}
                 </li>
               ))}
            </ul>

             <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 mt-auto">
               <a href="#contact" className="group/btn flex items-center justify-center gap-2 w-full py-4 bg-primary text-white hover:bg-primary/90 transition-all text-xs font-bold uppercase tracking-widest rounded-sm shadow-[0_0_20px_rgba(197,144,142,0.4)]">
                 Select Business <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
               </a>
            </div>
          </motion.div>

           {/* Premium */}
           <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -10 }}
            className="group border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-surface/50 p-8 rounded-2xl flex flex-col transition-all duration-300 hover:shadow-2xl hover:border-primary/30"
          >
            <div className="mb-8">
               <div className="flex justify-between items-start mb-4">
                 <h3 className="text-xl font-bold uppercase tracking-widest text-zinc-500">Premium + AI</h3>
                 <div className="bg-zinc-100 dark:bg-white/5 p-2 rounded-full text-zinc-400 group-hover:text-primary transition-colors">
                   <Globe size={16} />
                 </div>
               </div>
               <div className="flex flex-col">
                 <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Starting From</span>
                 <div className="flex items-baseline gap-1">
                    <span className="text-sm text-zinc-500">Rs.</span>
                    <span className="text-4xl font-serif text-zinc-900 dark:text-white">25,000</span>
                 </div>
                 <span className="text-xs text-zinc-400 mt-1 italic">+ domain fees*</span>
               </div>
               <p className="text-xs text-primary mt-4 font-bold tracking-wider flex items-center gap-1 bg-primary/5 py-2 px-3 rounded-lg w-fit">
                 <ShieldCheck size={12} /> PAY AFTER SATISFIED
               </p>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow border-t border-zinc-100 dark:border-zinc-800/50 pt-6">
               {[
                 "Fully Custom Bespoke Design",
                 "5+ Pages",
                 "AI Chat Assistant (Included Free)",
                 "Lead Capture Forms",
                 "Instagram Integration",
                 "Advanced SEO & Performance",
                 "Priority Support"
               ].map((feature, i) => (
                 <li key={i} className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                   <Star size={14} className="text-primary shrink-0" /> {feature}
                 </li>
               ))}
            </ul>

             <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 mt-auto">
               <a href="#contact" className="group/btn flex items-center justify-center gap-2 w-full py-4 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white hover:border-primary hover:text-primary transition-all text-xs font-bold uppercase tracking-widest rounded-sm">
                 Select Premium <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
               </a>
            </div>
          </motion.div>

        </div>

        {/* Domain Note */}
         <div className="text-center mb-24 max-w-3xl mx-auto">
            <div className="inline-flex items-start gap-3 p-6 bg-zinc-50 dark:bg-white/5 rounded-xl border border-dashed border-primary/20 text-left md:text-center">
                <Info size={20} className="text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="text-primary font-bold block md:inline mb-1 md:mb-0">* Domain Info: </span> 
                    Domain name registration costs (e.g., .com, .in, .co.uk) are separate from the development fee and are paid directly by the client. Prices typically range from Rs. 800 - Rs. 2,000 per year depending on the extension selected.
                </p>
            </div>
        </div>

        {/* Add-ons & Maintenance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div whileHover={{ y: -5 }} className="bg-zinc-50 dark:bg-surface/50 border border-primary/5 p-8 rounded-xl hover:border-primary/20 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                         <Zap className="text-primary" size={20} />
                    </div>
                    <h4 className="font-serif text-xl dark:text-white">AI Integration</h4>
                </div>
                <div className="mb-4">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Starting From</p>
                    <p className="text-2xl font-serif text-primary">Rs. 8,000 <span className="text-xs text-zinc-500">Standalone</span></p>
                </div>
                <p className="text-sm text-zinc-500 mb-4">Includes AI chat assistant, automated customer replies, and smart inquiry handling.</p>
                <p className="text-xs font-bold text-green-500 flex items-center gap-2"><Star size={12} fill="currentColor" /> FREE with Premium Plan</p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-zinc-50 dark:bg-surface/50 border border-primary/5 p-8 rounded-xl hover:border-primary/20 transition-all hover:shadow-lg">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                         <Globe className="text-primary" size={20} />
                    </div>
                    <h4 className="font-serif text-xl dark:text-white">Brand Setup</h4>
                </div>
                <div className="mb-4">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Starting From</p>
                    <p className="text-2xl font-serif text-primary">Rs. 5,000 <span className="text-xs text-zinc-500">One-time</span></p>
                </div>
                <p className="text-sm text-zinc-500 mb-4">Brand messaging & tone, content optimization, basic SEO setup, and Google visibility foundation.</p>
            </motion.div>

            <motion.div whileHover={{ y: -5 }} className="bg-zinc-50 dark:bg-surface/50 border border-primary/5 p-8 rounded-xl hover:border-primary/20 transition-all hover:shadow-lg">
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                         <ShieldCheck className="text-primary" size={20} />
                    </div>
                    <h4 className="font-serif text-xl dark:text-white">Care Plan</h4>
                </div>
                <div className="mb-4">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Starting From</p>
                    <p className="text-2xl font-serif text-primary">Rs. 2,000 <span className="text-xs text-zinc-500">/ month</span></p>
                </div>
                <p className="text-sm text-zinc-500 mb-4">After free year: Text & image changes, speed & security checks, backups & monitoring.</p>
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Pricing;