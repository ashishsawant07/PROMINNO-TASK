import React from 'react';
import logo from '../logo.png';

export const Footer = () => {
  return (
    <footer className="bg-white py-12 px-6 lg:px-8 border-t border-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="Company Logo" className="h-12 w-auto object-contain" />
          </div>
          <p className="text-xs text-muted max-w-xs leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Erat egestas id est tortor sit. Suspendisse lobortis ipsum.
          </p>
        </div>
        
        <div className="col-span-2 grid grid-cols-3 gap-4">
          <div>
            <h4 className="font-bold text-sm text-primary mb-4">Heading</h4>
            <ul className="space-y-3 text-xs text-muted">
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm text-primary mb-4">Heading</h4>
            <ul className="space-y-3 text-xs text-muted">
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm text-primary mb-4">Heading</h4>
            <ul className="space-y-3 text-xs text-muted">
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
              <li><a href="#" className="hover:text-primary">Link here</a></li>
            </ul>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-sm text-primary mb-4">Connect with us</h4>
          <div className="flex gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-colors cursor-pointer">
                {/* Social Icon Placeholder */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
