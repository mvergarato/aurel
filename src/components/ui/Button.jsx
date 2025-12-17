import React from 'react';

const Button = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseStyle = "px-8 py-3 text-sm font-medium tracking-wide transition-all duration-300 ease-out flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-[#111314] text-white hover:bg-[#C9A66B] hover:text-white border border-[#111314] hover:border-[#C9A66B]",
    outline: "bg-transparent text-[#111314] border border-[#111314] hover:bg-[#111314] hover:text-white",
    gold: "bg-[#C9A66B] text-white hover:bg-[#b08d55]",
    ghost: "text-[#111314] hover:text-[#C9A66B] px-0"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export default Button;
