import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { ImageLoader } from './ImageLoader';

export const Stats = () => {
  return (
    <section className="py-20 md:py-32 bg-[#F9F9F9] px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <SectionHeading 
          title="Our business strategy has helped many businesses across the globe" 
          subtitle="Lorem ipsum dolor sit amet consectetur. Erat egestas id est tortor sit. Suspendisse lobortis ipsum eget vehicula pellentesque ut mi"
          centered
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-4 justify-between items-center my-16 border-t border-b border-gray-200 py-8">
          {[
            { label: "Clients", num: "120" },
            { label: "Annual growth", num: "120%" },
            { label: "No of projects", num: "1k+" },
            { label: "Positive ratings", num: "98%" }
          ].map((stat, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`text-center p-4 transition-transform cursor-default ${idx !== 0 ? 'sm:border-l border-gray-200' : ''}`}
            >
              <div className="text-xs sm:text-sm font-bold text-primary mb-2 uppercase tracking-wide">{stat.label}</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-muted drop-shadow-sm">{stat.num}</div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[300px] md:h-[500px] overflow-hidden shadow-2xl group"
        >
          <div className="w-full h-full transform transition-transform duration-1000 group-hover:scale-105">
            <ImageLoader 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80" 
              alt="Business strategy meeting" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
