import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Button } from './Button';
import { ImageLoader } from './ImageLoader';

export const WhyUs = () => {
  const points = [
    { title: "Strategic Planning", desc: "We map out your vision to ensure a solid foundation before design begins." },
    { title: "User-Centric Design", desc: "Every decision is made with your end-user in mind, optimizing for engagement." },
    { title: "Scalable Architecture", desc: "We build systems that grow with your business, not just static pages." },
    { title: "Continuous Delivery", desc: "Iterative improvements ensure your product is always evolving and improving." },
  ];

  return (
    <section className="py-20 md:py-32 bg-white px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading 
          title="Why our clients trust us" 
          subtitle="Lorem ipsum dolor sit amet consectetur. Erat egestas id est tortor sit. Suspendisse lobortis ipsum eget vehicula pellentesque ut mi est donec mauris et tellus facilisis ut tempor sit congue."
          centered
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mt-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 h-[300px] sm:h-[400px] lg:h-[500px]"
          >
             <div className="col-span-1 row-span-2 overflow-hidden shadow-lg group">
               <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                 <ImageLoader src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80" alt="Collage 1" />
               </div>
             </div>
             <div className="col-span-1 row-span-1 overflow-hidden shadow-md group">
               <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                 <ImageLoader src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80" alt="Collage 2" />
               </div>
             </div>
             <div className="col-span-1 row-span-1 overflow-hidden shadow-lg translate-y-4 sm:translate-y-8 group">
               <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                 <ImageLoader src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80" alt="Collage 3" />
               </div>
             </div>
          </motion.div>
          
          <div className="space-y-6">
            {points.map((point, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex gap-4 items-start group cursor-default transition-transform"
              >
                <div className="w-6 h-6 rounded-full border border-primary text-primary flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                  <Check size={14} />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-primary mb-1 group-hover:text-blue-600 transition-colors">{point.title}</p>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{point.desc}</p>
                </div>
              </motion.div>
            ))}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pt-4 inline-block">
              <Button variant="primary" className="rounded-none px-8">Learn More</Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
