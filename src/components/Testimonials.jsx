import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ImageLoader } from './ImageLoader';

export const Testimonials = () => {
  const testimonials = [
    {
      quote: "Working with this team was an absolute pleasure. They took our vague ideas and transformed them into a breathtaking digital experience that our users love.",
      name: "Sarah Jenkins",
      role: "CEO at TechFlow",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "Their attention to detail and ability to balance beautiful aesthetics with functional UX is unparalleled. We saw a 40% increase in conversions after the redesign.",
      name: "David Chen",
      role: "Product Manager at Innovate",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "An incredible team of professionals who truly understand how to build for scale. The resulting platform was fast, responsive, and beautifully designed.",
      name: "Elena Rodriguez",
      role: "CTO at Nexus",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"
    },
    {
      quote: "They delivered ahead of schedule and the code quality was fantastic. It's rare to find an agency that cares as much about your product as you do.",
      name: "Michael Chang",
      role: "Founder at StartupX",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Show 2 items per view
  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 2 >= testimonials.length ? 0 : prev + 2));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 2 < 0 ? testimonials.length - 2 : prev - 2));
  };

  const currentPair = testimonials.slice(currentIndex, currentIndex + 2);

  return (
    <section className="pt-20 pb-10 md:pt-32 md:pb-16 bg-white px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Our happy clients" centered />
        
        <div className="relative flex items-center justify-center mt-12 md:mt-16 w-full mx-auto">
          {/* Desktop Left Button */}
          <button 
            onClick={prevTestimonial}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 -mt-4 -left-6 lg:-left-12 w-10 h-10 rounded-full border border-gray-200 items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all shadow-sm z-10 bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          
          <div className="w-full relative min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 gap-8 w-full"
              >
                {currentPair.map((testimonial, idx) => (
                  <div key={idx} className="bg-white p-8 md:p-10 border border-gray-100 shadow-md rounded-sm w-full flex flex-col justify-between hover:shadow-lg transition-shadow">
                    <div>
                      <p className="text-sm md:text-base text-muted leading-relaxed mb-8">
                        "{testimonial.quote}"
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <ImageLoader src={testimonial.avatar} alt={testimonial.name} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-primary">{testimonial.name}</div>
                        <div className="text-xs font-medium text-muted">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Desktop Right Button */}
          <button 
            onClick={nextTestimonial}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 -mt-4 -right-6 lg:-right-12 w-10 h-10 rounded-full border border-gray-200 items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all shadow-sm z-10 bg-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Mobile Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {[...Array(Math.ceil(testimonials.length / 2))].map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setCurrentIndex(idx * 2)}
              className={`w-2 h-2 rounded-full transition-all ${currentIndex === idx * 2 ? 'bg-primary w-6' : 'bg-gray-300'}`}
              aria-label={`Go to slide pair ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
