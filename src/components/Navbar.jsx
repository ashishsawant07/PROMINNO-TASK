import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import logo from '../logo.png';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ['Link 1', 'Link 2', 'Link 3', 'Link 4'];

  return (
    <nav className="w-full top-0 z-50 bg-white border-b border-border transition-all duration-300 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex-shrink-0 flex items-center gap-2">
          <img src={logo} alt="Company Logo" className="h-12 md:h-16 w-auto object-contain" />
        </div>
        
        <div className="hidden md:flex items-center space-x-12">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="text-textMain hover:text-primary font-medium transition-colors text-sm uppercase tracking-wide">
              {link}
            </a>
          ))}
        </div>
        
        <div className="hidden md:block">
          <Button variant="primary" className="py-2.5 rounded-none px-8">Button</Button>
        </div>

        <button className="md:hidden p-2 text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border overflow-hidden absolute w-full"
          >
            <div className="px-6 py-4 space-y-4">
              {links.map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="block text-lg font-medium text-textMain py-2" onClick={() => setIsOpen(false)}>
                  {link}
                </a>
              ))}
              <Button variant="primary" className="w-full mt-4 rounded-none">Button</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
