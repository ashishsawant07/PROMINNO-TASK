import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

export const Partners = () => {
  const logos = ['LogoIpsum', 'LogoIpsum', 'LogoIpsum', 'LogoIpsum'];
  return (
    <section className="py-10 md:py-12 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <SectionHeading title="Our Partners" centered />
        <div className="flex justify-center gap-12 md:gap-24 items-center flex-wrap mt-6">
          {logos.map((logo, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.5, type: "spring" }}
              className="flex items-center gap-2 text-xl font-bold text-gray-400"
            >
              <div className="w-6 h-6 border-2 border-gray-400 rounded-sm hover:border-primary transition-colors"></div>
              <span className="hover:text-primary transition-colors cursor-default">{logo}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
