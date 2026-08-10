import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';

export const CTA = () => {
  return (
    <section className="py-16 bg-white px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-6xl mx-auto bg-primary text-white p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl rounded-sm"
      >
        <div>
          <h2 className="text-2xl font-bold mb-2">Need more information?</h2>
          <p className="text-sm text-gray-400">Lorem ipsum dolor sit amet consectetur. Erat egestas id est tortor sit.</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-white text-primary font-bold transition-colors hover:bg-gray-200"
        >
          Button
        </motion.button>
      </motion.div>
    </section>
  );
};
