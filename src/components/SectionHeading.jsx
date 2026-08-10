import React from 'react';
import { motion } from 'framer-motion';

export const SectionHeading = ({ title, subtitle, centered = false }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className={`mb-12 ${centered ? 'text-center flex flex-col items-center' : ''}`}
  >
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary leading-tight mb-4">{title}</h2>
    {subtitle && <p className="text-muted text-base max-w-2xl leading-relaxed">{subtitle}</p>}
  </motion.div>
);
