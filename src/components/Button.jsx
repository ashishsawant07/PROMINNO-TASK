import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-primary text-white hover:bg-black hover:scale-105",
    secondary: "bg-secondaryBg text-primary hover:bg-gray-200 hover:scale-105",
    outline: "border border-border text-primary hover:border-primary hover:bg-secondaryBg"
  };
  
  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
