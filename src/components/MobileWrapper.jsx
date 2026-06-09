import React from 'react';

export default function MobileWrapper({ children }) {
  return (
    
    <div className="min-h-screen w-full bg-[#ECEFF1] flex items-center justify-center p-4 antialiased font-sans">
      
      
      <div className="w-full max-w-[420px] h-[860px] bg-[#F7F8FA] rounded-[36px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border-[10px] border-[#1A1A1A] overflow-hidden relative flex flex-col">
        
        
        <div className="absolute top-0 inset-x-0 h-6 bg-transparent flex justify-center items-center z-50 pointer-events-none">
          <div className="w-32 h-4 bg-[#1A1A1A] rounded-b-xl"></div>
        </div>

        <div className="flex-1 h-full overflow-y-auto overflow-x-hidden pt-6 scrollbar-none">
          {children}
        </div>
        
       
        <div className="h-4 w-full bg-transparent flex justify-center items-center pb-1 pointer-events-none">
          <div className="w-28 h-1 bg-gray-400 rounded-full"></div>
        </div>

      </div>
    </div>
  );
}