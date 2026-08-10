import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Button } from './Button';
import { ImageLoader } from './ImageLoader';

export const Blog = () => {
  const posts = [
    {
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
      title: "The future of interactive web design",
      desc: "Explore how subtle animations and micro-interactions drastically improve user retention and satisfaction."
    },
    {
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
      title: "Building scalable design systems",
      desc: "A comprehensive guide to creating modular, maintainable, and robust design components for enterprise applications."
    },
    {
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80",
      title: "Why your logo is the least important part",
      desc: "Delving into the holistic approach to brand identity beyond just visual marks and typography."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-[#F9F9F9] px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Latest blog" centered />
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10 mt-12 mb-16">
          {posts.map((post, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="overflow-hidden h-48 sm:h-56">
                <div className="w-full h-full transform transition-transform duration-700 group-hover:scale-105">
                  <ImageLoader src={post.image} alt={post.title} />
                </div>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-base sm:text-lg font-bold text-primary mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-xs sm:text-sm text-muted mb-6 leading-relaxed line-clamp-3">{post.desc}</p>
                <div className="text-xs font-bold text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                  <span className="underline underline-offset-4 decoration-2 decoration-transparent group-hover:decoration-primary transition-all">Learn More</span>
                  <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <Button variant="primary" className="rounded-none px-10 mx-auto">View All Articles</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
