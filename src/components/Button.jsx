import React from 'react';
export default function Button({ 
  children, 
  onClick, 
  type = "button", 
  variant = "primary", 
  disabled = false,
  className = "" 
}) {
  
  const baseStyles = "w-full py-3.5 px-4 rounded-xl text-sm font-semibold transition-all duration-200 text-center block focus:outline-none";
  const variants = {
    primary: "bg-[#6C34FE] text-white hover:bg-[#5b2be0] active:scale-[0.99]",
    secondary: "bg-[#CBC0FF] text-[#1D2226] hover:bg-[#b9adfa] active:scale-[0.99]",
    disabled: "bg-[#CBCBCB] text-white cursor-not-allowed"
  };
    const selectedVariant = disabled ? variants.disabled : variants[variant];

 return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${selectedVariant} ${className}`}
    >
      {children}
    </button>
  );
}