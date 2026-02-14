import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Web Design',
    message: ''
  });
  const [status, setStatus] = useState<null | 'success' | 'error'>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const form = e.target as HTMLFormElement;
    const data = new FormData(form);

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data as any).toString(),
    })
      .then(() => {
          setStatus('success');
          setFormData({ name: '', email: '', service: 'Web Design', message: '' });
      })
      .catch((error) => {
          console.error(error);
          setStatus('error');
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-32 scroll-mt-28 relative overflow-hidden bg-background-light dark:bg-background-dark transition-colors duration-500">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full liquid-gradient opacity-50"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-serif dark:text-white text-zinc-900 mb-8">
            Let's create something <br />
            <span className="text-gradient-rose italic">unforgettable.</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto text-lg">
            Currently accepting a limited number of select partnerships.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-white dark:bg-surface p-8 md:p-12 rounded-2xl shadow-2xl border border-primary/10"
          >
            {status === 'success' ? (
               <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-green-500 text-2xl">✓</span>
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-2">Message Sent</h3>
                  <p className="text-zinc-400">We'll be in touch shortly.</p>
                  <button 
                    onClick={() => setStatus(null)}
                    className="mt-6 text-primary text-sm uppercase font-bold tracking-widest hover:text-white"
                  >
                    Send another
                  </button>
               </div>
            ) : (
              <form 
                name="contact" 
                method="post" 
                data-netlify="true" 
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="contact" />
                <div hidden>
                   <input name="bot-field" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs uppercase tracking-widest font-bold text-zinc-500">Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 dark:bg-background-dark border border-zinc-200 dark:border-zinc-800 rounded-sm p-4 text-zinc-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest font-bold text-zinc-500">Email</label>
                    <input 
                      type="email" 
                      name="email" 
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-zinc-50 dark:bg-background-dark border border-zinc-200 dark:border-zinc-800 rounded-sm p-4 text-zinc-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="service" className="text-xs uppercase tracking-widest font-bold text-zinc-500">Service Interest</label>
                    <div className="relative">
                      <select 
                        name="service" 
                        id="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-zinc-50 dark:bg-background-dark border border-zinc-200 dark:border-zinc-800 rounded-sm p-4 text-zinc-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                      >
                        <option>Web Architecture & Design</option>
                        <option>Visual Identity Branding</option>
                        <option>Strategic Growth Consulting</option>
                        <option>Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                        ▼
                      </div>
                    </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest font-bold text-zinc-500">Project Details</label>
                  <textarea 
                    name="message" 
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 dark:bg-background-dark border border-zinc-200 dark:border-zinc-800 rounded-sm p-4 text-zinc-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="Tell us about your vision..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-all hover:shadow-[0_0_40px_rgba(238,43,91,0.4)] mt-4"
                >
                  Inquire About A Project
                </button>
              </form>
            )}
          </motion.div>

          {/* Location / Info Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            {/* Map Container */}
            <div className="flex-grow min-h-[400px] w-full bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-xl border border-primary/10 relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1490.5847425893356!2d-2.305988229864273!3d53.53508496739669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487ba3381014e03f%3A0xe285317769502621!2sThe%20Rock%2C%20Bury!5e0!3m2!1sen!2suk!4v1715423851000!5m2!1sen!2suk" 
                width="100%" 
                height="100%" 
                style={{border:0, filter: 'grayscale(100%) contrast(1.2) opacity(0.8)'}} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 dark:invert-[.9] transition-all duration-500"
                title="Paragon South Location"
              ></iframe>
              <div className="absolute bottom-4 left-4 bg-white dark:bg-black/80 backdrop-blur-md p-4 rounded-lg border border-primary/20 shadow-lg">
                 <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-1">
                   <MapPin size={14} /> Location
                 </div>
                 <p className="text-zinc-800 dark:text-zinc-200 text-sm font-serif">Greater Manchester, UK</p>
                 <a 
                   href="https://maps.app.goo.gl/QiviH7xQonoNpsL3A" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="text-[10px] text-zinc-500 hover:text-primary mt-2 block underline"
                 >
                   Open in Maps
                 </a>
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="tel:03038743535" className="bg-white dark:bg-surface p-6 rounded-xl border border-primary/10 hover:border-primary/30 transition-all group flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                   <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Call Us</p>
                   <p className="text-zinc-900 dark:text-white font-serif">0303 874 3535</p>
                </div>
              </a>
              
              <a href="mailto:paragonsouth@outlook.com" className="bg-white dark:bg-surface p-6 rounded-xl border border-primary/10 hover:border-primary/30 transition-all group flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                   <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">Email Us</p>
                   <p className="text-zinc-900 dark:text-white font-serif text-sm">paragonsouth@outlook.com</p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;