import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="glass-panel border-b border-border sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 max-w-screen-2xl flex items-center justify-between">
        
        {/* Logo / Title Area */}
        <div className="flex items-center gap-4 group cursor-default">
          
          {/* Decryption Logo */}
          <div className="relative flex items-center justify-center w-11 h-11">
            {/* Outer Glow Ring */}
            <div className="absolute inset-0 bg-primary-500/10 rounded-xl blur-md group-hover:bg-primary-500/20 transition-all duration-500"></div>
            <div className="absolute inset-0 border border-primary-500/30 rounded-xl group-hover:scale-105 transition-transform duration-500"></div>
            
            {/* Digital Cipher Icon */}
            <div className="relative w-6 h-6 text-primary-500 overflow-hidden">
                {/* Keyhole/Data Shape */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" className="opacity-80"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                {/* Scanning Line Animation */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-400/50 to-transparent h-[40%] w-full animate-scan pointer-events-none"></div>
            </div>
            
            {/* Corner Accents */}
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 border-t border-r border-primary-400 opacity-50"></div>
            <div className="absolute -bottom-0.5 -left-0.5 w-2 h-2 border-b border-l border-primary-400 opacity-50"></div>
          </div>

          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight animate-text-shimmer">كهيعص</h1>
            <span className="text-[10px] text-content-low tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity -mt-0.5">
              Decryption Protocol
            </span>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-input border border-border">
           <div className="h-1.5 w-1.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(108,99,255,0.8)] animate-pulse"></div>
           <span className="text-[10px] text-content-low font-mono">SYSTEM READY</span>
        </div>

      </div>
    </header>
  );
};

export default Header;