import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { ImageLoader } from './ImageLoader';

export const Hero = () => {
  return (
    <section className="bg-[#F3F4F6] py-16 md:py-24 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-primary leading-[1.1] mb-6 drop-shadow-sm">
            Great design is invisible
          </h1>
          <p className="text-base sm:text-lg text-muted mb-8 leading-relaxed max-w-md">
            Lorem ipsum dolor sit amet consectetur. Erat egestas id est tortor sit. Suspendisse lobortis ipsum.
          </p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <Button variant="primary" className="rounded-none px-10">
              Explore Our Work
            </Button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[300px] sm:h-[400px] md:h-[500px] w-full overflow-hidden group shadow-xl"
        >
          <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
            <ImageLoader 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80" 
              alt="Creative team collaborating" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
