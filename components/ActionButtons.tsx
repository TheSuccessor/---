import React from 'react';
import { ProcessingStatus } from '../types';

interface ActionButtonsProps {
  onConvert: () => void;
  onClear: () => void;
  status: ProcessingStatus;
  disabled: boolean;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ onConvert, onClear, status, disabled }) => {
  const isWorking = status === ProcessingStatus.PROCESSING || status === ProcessingStatus.STREAMING;

  return (
    <div className="flex lg:flex-col gap-6 items-center">
      
      {/* Primary Convert Button */}
      <button
        onClick={onConvert}
        disabled={disabled || isWorking}
        className={`
            group relative flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-full transition-all duration-300 ease-out
            ${disabled 
                ? 'bg-surface text-content-low cursor-not-allowed border border-border' 
                : 'bg-primary-500 text-white shadow-glow hover:shadow-glow-hover hover:bg-primary-600 hover:scale-105 active:scale-95'}
        `}
        aria-label="تحويل النص"
        title="تحويل (Ctrl+Enter)"
      >
        {isWorking ? (
           <svg className="animate-spin h-8 w-8 text-white/90" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 lg:h-9 lg:w-9 transition-transform duration-500 group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             {/* Left Arrow for RTL context */}
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        )}
      </button>

      {/* Clear Button (Secondary) */}
      <button
        onClick={onClear}
        disabled={disabled && !isWorking}
        className={`
            w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center rounded-full border border-border text-content-low bg-surface
            transition-all duration-300
            ${(disabled && !isWorking) 
                ? 'opacity-30 cursor-not-allowed' 
                : 'hover:border-red-900/30 hover:text-red-400 hover:bg-red-900/10 hover:rotate-90 shadow-sm'}
        `}
        title="مسح الكل"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default ActionButtons;