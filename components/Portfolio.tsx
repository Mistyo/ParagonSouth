import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "The Obsidian Boutique",
    client: "Luxe Realty",
    year: "2024",
    category: "Visual Identity & Architectural Web Design",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3a_myFz6a7H-cr2Yybqdmll4PWZDDTfjZId1P5hugwd0r3QYDsBZ15ASJGlMO2aTUQ68soS12Z28N8WiIUN6qn1xCo-aEP_UTAZt8HUAQpvFL3UvunltctkjzUwbATmAprbXDeIUCQXBAaQ2dJTi95DehwJaeYiMS02u9QIPcrwymGBAR8CcQyAcz5tuviHfZUpYEXGJ7oh9anlgsLloEX9WlbQoiRPkA0H9I311M7lU4KY0_CAJ6zAAdJR81uZk8Pzdes4ISWvg",
    offset: false
  },
  {
    title: "The Kinetic Flow",
    client: "Apex Wellness",
    year: "2023",
    category: "E-commerce Experience & Motion Design",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1TpDcutv4NybMeMpzNax19HMul2BxuxvH_KDGYi9O6WhmOX_mbCZ3JWn6H0QRyYY2i7tNGmqzpUc3ggM24LyPtMHIBgeZ8fF8LWQDaccGyusW54LId4f3TSkjXNjWWGqZQrmKFiLdcE_8lFRm80P8ERCYRfVJHuJPgG6GB7ZMnY0-3FDJ79-Bsj6Fk6wWEPheJ6e95DDF_0WFT1NaHwc_vSOKLs_8SDbsdTCGPNSqd7baSjKEpon_7_bazHgj8uTw-csNFs9i2mg",
    offset: true
  },
  {
    title: "Elysian Threads",
    client: "Vogue Collective",
    year: "2024",
    category: "Full Brand Architecture & Web Platform",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0ntF3U-JQNINYHIgFbF7gwuYEOs3uwemNEwFJAJxWowXFY9f2h3J-j-h6PKxNxIQgQZ733epn89sKu90ebiMWde8qjWGEQqknW7ubVkazQTRDl10b7gUrPKJcvdPyTeGAEI_U8XU2gEA8OKx88WOzDEBvenouufQdK6jdH9Ldy1EnCVR2nb8hoBHTGhnrjIX4SdYnfIdKvgsikP8B65AXNFxs19eb8_NlQ8RMlAJphDJm6p2_SyZwxeaxCEiJHfr_UOK9qqlko5k",
    offset: false
  },
  {
    title: "Strategic Horizon",
    client: "Nova Capital",
    year: "2024",
    category: "Fintech Interface & Strategic Growth",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBZLT7G7QHsWNfy88F_jhcSiiv6MZ8a9JyPb4n658LP1zd39T2zFK8JsUcpYxlWaKkZqUSfD6MASCulGL71ESR56XgJB-faQ-Icl8EUa-NIBMXhJIMu7PZ0EwK0SLItUcHLzSg50qwFE9DYO8A5_rtuFiHjxeH59pdw-hny57IzpcpNoXJFKG-WuJHD23B4aI3YrgSZ3nrMz8S7cdtwLi6z-QyOs8AR6AHRwfCnEcSYz4f0LhQyI7tBgXHmun1tfAAxcbdmu4fgTM",
    offset: true
  }
];

const Portfolio: React.FC = () => {
  return (
    <section id="artistry" className="py-32 scroll-mt-28 bg-background-light dark:bg-background-dark relative transition-colors duration-500">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
        >
          <div>
            <h2 className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4">Portfolio</h2>
            <h3 className="text-4xl md:text-6xl font-serif dark:text-white text-zinc-900">Our Artistry</h3>
          </div>
          <p className="text-zinc-600 dark:text-zinc-500 max-w-md text-sm leading-loose">
            Each project is a bespoke masterpiece, meticulously crafted to align with the unique vision of elite small businesses.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`group relative overflow-hidden bg-white dark:bg-surface rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 ${project.offset ? 'md:mt-24' : ''}`}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>
              <div className="p-8 border-t border-primary/10 relative z-10 bg-white dark:bg-surface transition-colors duration-500">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold">{project.client}</span>
                  <span className="text-zinc-500 text-[10px] uppercase tracking-[0.2em]">{project.year}</span>
                </div>
                <h4 className="text-2xl font-serif dark:text-white text-zinc-900 mb-2">{project.title}</h4>
                <p className="text-zinc-500 text-sm">{project.category}</p>
              </div>
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;