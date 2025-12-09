import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 mt-auto">
      <div className="container mx-auto px-6 max-w-screen-2xl flex flex-col items-center justify-center text-center gap-3">
        <div className="w-8 h-px bg-border mb-2"></div>
        <p className="text-content-low text-[10px] font-medium tracking-wider font-sans">
          KHYAS SYSTEM © {new Date().getFullYear()} • كهيعص
        </p>
      </div>
    </footer>
  );
};

export default Footer;