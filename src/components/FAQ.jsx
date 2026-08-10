import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ImageLoader } from './ImageLoader';

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border border-gray-200 mb-4 bg-white transition-shadow hover:shadow-md">
    <button className="flex w-full items-center justify-between text-left p-5 md:p-6 focus:outline-none group" onClick={onClick}>
      <span className="text-sm md:text-base font-bold text-primary group-hover:text-blue-600 transition-colors pr-6">{question}</span>
      <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
      </span>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }} 
          animate={{ height: 'auto', opacity: 1 }} 
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden bg-white"
        >
          <p className="px-5 md:px-6 pb-6 text-sm text-muted leading-relaxed border-t border-gray-100 pt-4">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);
  
  const faqs = [
    { q: "How does the design process work?", a: "We start with a thorough discovery phase, followed by wireframing, visual design, and interactive prototyping. We ensure continuous feedback loops at every stage." },
    { q: "Do you provide development services too?", a: "Yes, our team consists of both world-class designers and expert engineers who work closely together to ensure the final product matches the vision perfectly." },
    { q: "How long does a typical project take?", a: "A standard website redesign takes around 6-8 weeks, while full product design and development can take 3-6 months depending on complexity and scope." }
  ];

  return (
    <section className="pt-10 pb-20 md:pt-16 md:pb-32 bg-[#F9F9F9] px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full h-[300px] md:h-[500px] overflow-hidden shadow-lg group"
        >
          <div className="w-full h-full transform transition-transform duration-1000 group-hover:scale-105">
            <ImageLoader 
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80" 
              alt="FAQ visual" 
            />
          </div>
        </motion.div>
        
        <div className="flex flex-col">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-primary tracking-tight mt-0 md:mt-2">Frequently asked questions</h2>
          <div className="space-y-0">
            {faqs.map((faq, idx) => (
              <FAQItem 
                key={idx} 
                question={faq.q} 
                answer={faq.a} 
                isOpen={openIdx === idx} 
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
