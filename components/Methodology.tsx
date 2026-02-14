import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, PenTool, TrendingUp, X, CheckCircle2, ArrowRight } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}

const Methodology: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const services: Service[] = [
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: "Visual Identity",
      description: "We define the aesthetic soul of your brand, creating a visual language that resonates with luxury markets.",
      details: [
        "Bespoke Logo Design & Monograms",
        "Comprehensive Brand Guidelines",
        "Typography & Color Theory Selection",
        "Packaging & Stationery Design",
        "Art Direction for Photography"
      ]
    },
    {
      icon: <PenTool className="w-8 h-8 text-primary" />,
      title: "Web Architecture",
      description: "Precision-engineered code meets fluid interface design. We build sites that are as fast as they are beautiful.",
      details: [
        "Custom React & TypeScript Development",
        "Interactive WebGL & Motion Effects",
        "Headless CMS Integration",
        "Performance Optimization (Core Web Vitals)",
        "Accessibility Compliance (WCAG 2.1)"
      ]
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Strategic Growth",
      description: "We don't just launch; we optimize. Using data-driven insights to ensure your digital presence scales effectively.",
      details: [
        "Technical SEO Audits & Implementation",
        "Conversion Rate Optimization (CRO)",
        "User Experience (UX) Research",
        "Content Strategy & Copywriting",
        "Analytics & Performance Reporting"
      ]
    }
  ];

  return (
    <section id="process" className="py-32 scroll-mt-28 bg-white dark:bg-surface transition-colors duration-500 relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mb-24"
        >
          <h2 className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-6">Our Methodology</h2>
          <h3 className="text-4xl md:text-5xl font-serif dark:text-white text-zinc-900 leading-tight">
            The intersection of liquid design and strategic architecture.
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              layoutId={`card-${index}`}
              onClick={() => setSelectedService(service)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative p-8 border border-primary/10 rounded-xl bg-gray-50 dark:bg-background-dark/50 hover:border-primary/30 transition-colors duration-300 group cursor-pointer hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
              <h5 className="text-xl font-serif dark:text-white text-zinc-900 mb-4">{service.title}</h5>
              <p className="text-zinc-600 dark:text-zinc-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2 group-hover:gap-4 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary/10 rounded-full blur-xl group-hover:bg-primary/20 transition-all"></div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background-dark/80 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#0a0506] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-primary/20 relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors z-10 group"
              >
                <X className="w-6 h-6 text-zinc-500 dark:text-zinc-400 group-hover:rotate-90 transition-transform duration-300" />
              </button>

              <div className="p-8 md:p-12 max-h-[90vh] overflow-y-auto custom-scrollbar">
                <div className="mb-8">
                    <div className="inline-block p-3 rounded-lg bg-primary/5 mb-6">
                        {selectedService.icon}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif dark:text-white text-zinc-900 mb-4">
                        {selectedService.title}
                    </h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed">
                        {selectedService.description}
                    </p>
                </div>

                <div className="space-y-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary border-b border-primary/10 pb-2">Included Deliverables</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedService.details.map((detail, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + (idx * 0.1) }}
                                className="flex items-start gap-3"
                            >
                                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                <span className="text-sm text-zinc-600 dark:text-zinc-300 font-medium">{detail}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <span className="text-xs text-zinc-400 uppercase tracking-wider hidden md:block">Paragon South Methodology</span>
                    <button 
                        onClick={() => {
                            setSelectedService(null);
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="w-full md:w-auto bg-primary text-white px-8 py-3 rounded-sm text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-[0_4px_14px_0_rgba(238,43,91,0.39)] hover:-translate-y-0.5"
                    >
                        Start Your Project
                    </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Methodology;