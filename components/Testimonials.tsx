import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Paragon South doesn't just build websites; they craft digital legacies. The attention to detail and lack of generic AI filler is refreshing in today's market.",
    author: "Elena V.",
    role: "CEO, Luxe Realty",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "Finally, an agency that understands that true luxury lies in the code, not just the visuals. Our platform is faster, sharper, and uniquely ours.",
    author: "Marcus T.",
    role: "Director, Apex Wellness",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  },
  {
    quote: "Working with the team was seamless. They delivered a high-performance site that stands out against the sea of template-based competitors.",
    author: "Sarah J.",
    role: "Founder, Vogue Collective",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 bg-background-light dark:bg-background-dark relative overflow-hidden transition-colors duration-500">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-6">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif dark:text-white text-zinc-900">
            Endorsed by Excellence
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-surface p-10 rounded-xl shadow-lg border border-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-6" />
              <p className="text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed italic mb-8 flex-grow">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={item.image} alt={item.author} className="w-12 h-12 rounded-full object-cover grayscale" />
                <div>
                  <h4 className="font-serif text-zinc-900 dark:text-white text-lg">{item.author}</h4>
                  <p className="text-primary text-xs uppercase tracking-widest font-bold">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;