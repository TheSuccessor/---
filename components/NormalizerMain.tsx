import React, { useState, useCallback, useEffect, useRef } from 'react';
import { normalizeArabicTextStream } from '../services/geminiService';
import { ProcessingStatus } from '../types';
import ActionButtons from './ActionButtons';

const NormalizerMain: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [status, setStatus] = useState<ProcessingStatus>(ProcessingStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // Refs for auto-scrolling
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const getStats = (text: string) => {
    return {
      chars: text.length,
      words: text.trim() ? text.trim().split(/\s+/).length : 0
    };
  };

  const inputStats = getStats(inputText);
  const outputStats = getStats(outputText);

  const handleConvert = useCallback(async () => {
    if (!inputText.trim()) return;

    setStatus(ProcessingStatus.PROCESSING);
    setErrorMessage(null);
    setOutputText('');

    try {
      const stream = normalizeArabicTextStream(inputText);
      let hasReceivedData = false;

      for await (const chunk of stream) {
        if (!hasReceivedData) {
            hasReceivedData = true;
            setStatus(ProcessingStatus.STREAMING);
        }
        setOutputText(prev => prev + chunk);
        
        // Auto scroll to bottom during stream
        if(outputRef.current) {
           outputRef.current.scrollTop = outputRef.current.scrollHeight;
        }
      }

      if (hasReceivedData) {
        setStatus(ProcessingStatus.SUCCESS);
      } else {
         throw new Error("استجابة فارغة من النموذج.");
      }
    } catch (error: any) {
      setStatus(ProcessingStatus.ERROR);
      setErrorMessage(error.message || "حدث خطأ غير متوقع.");
    }
  }, [inputText]);

  const handleClear = () => {
    if(window.confirm('هل أنت متأكد من مسح جميع النصوص؟')) {
        setInputText('');
        setOutputText('');
        setStatus(ProcessingStatus.IDLE);
        setErrorMessage(null);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };
  
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err);
    }
  };

  const handleDownload = () => {
      if (!outputText) return;
      const element = document.createElement("a");
      const file = new Blob([outputText], {type: 'text/plain;charset=utf-8'});
      element.href = URL.createObjectURL(file);
      element.download = `k_h_y_a_s_decoded_${new Date().getTime()}.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + Enter to convert
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        if (inputText.trim() && status !== ProcessingStatus.PROCESSING && status !== ProcessingStatus.STREAMING) {
          handleConvert();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputText, status, handleConvert]);

  return (
    <div className="space-y-6">
      
      {/* Intro Text */}
      <div className="text-center space-y-4 max-w-2xl mx-auto mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold animate-text-shimmer pb-2">كهيعص</h2>
        <p className="text-content-medium text-sm md:text-base font-light leading-relaxed max-w-prose mx-auto">
          نظام متطور لفك تشفير النصوص القرآنية المعقدة ومعالجة الرموز الرقمية إلى نص قياسي دقيق.
        </p>
        
        {/* Shortcut Hint */}
        <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-[10px] text-content-low mt-2">
            <span>اختصار سريع:</span>
            <kbd className="bg-input px-1.5 py-0.5 rounded border border-border text-content-medium font-sans">Ctrl</kbd>
            <span>+</span>
            <kbd className="bg-input px-1.5 py-0.5 rounded border border-border text-content-medium font-sans">Enter</kbd>
            <span>للتحويل</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-6 lg:gap-8 items-stretch relative">
          
        {/* INPUT COLUMN */}
        <div className="flex flex-col h-full space-y-3">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-2">
                <label className="text-xs font-semibold text-content-low tracking-wide uppercase">مُدخلات النظام</label>
                <div className="flex items-center gap-2">
                    <button onClick={handlePaste} className="text-[10px] text-content-medium hover:text-primary-400 transition-colors flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                           <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                        </svg>
                        لصق
                    </button>
                     <button onClick={() => setInputText('')} className="text-[10px] text-content-medium hover:text-red-400 transition-colors">مسح</button>
                </div>
            </div>

            {/* Card */}
            <div className="relative flex-grow bg-surface rounded-3xl border border-border shadow-card transition-all duration-300 focus-within:border-primary-500/30 focus-within:shadow-glow overflow-hidden h-[500px] lg:h-[600px] group">
                <textarea
                    className="w-full h-full p-6 md:p-8 bg-input/50 resize-none outline-none text-xl md:text-2xl leading-loose text-content-high placeholder-content-low/50"
                    placeholder="ضع النص المشفر هنا..."
                    dir="rtl"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                />
            </div>

            {/* Footer Stats */}
            <div className="flex justify-between px-3 text-[10px] text-content-low font-mono">
                <span>W: {inputStats.words}</span>
                <span>C: {inputStats.chars}</span>
            </div>
        </div>

        {/* ACTIONS COLUMN (Vertical on Desktop, Horizontal on Mobile) */}
        <div className="flex lg:flex-col items-center justify-center gap-4 py-2 lg:py-0 z-10 sticky top-[80px] lg:top-0">
             <ActionButtons 
                onConvert={handleConvert} 
                onClear={handleClear} 
                status={status}
                disabled={!inputText.trim()}
             />
        </div>

        {/* OUTPUT COLUMN */}
        <div className="flex flex-col h-full space-y-3">
             {/* Toolbar */}
             <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                    <label className="text-xs font-semibold text-content-low tracking-wide uppercase">النتيجة المعالجة</label>
                    {status === ProcessingStatus.SUCCESS && (
                         <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
                    )}
                </div>
                <div className="flex items-center gap-3">
                     {outputText && (
                        <>
                            <button onClick={handleDownload} className="text-[10px] text-content-medium hover:text-primary-400 transition-colors flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                                TXT
                            </button>
                             <button onClick={() => handleCopy(outputText)} className="text-[10px] text-content-medium hover:text-primary-400 transition-colors flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                                    <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                                </svg>
                                نسخ
                            </button>
                        </>
                     )}
                </div>
            </div>

            {/* Card */}
            <div className={`relative flex-grow rounded-3xl border shadow-card overflow-hidden h-[500px] lg:h-[600px] transition-all duration-500
                 ${status === ProcessingStatus.ERROR ? 'bg-red-900/5 border-red-500/20' : 'bg-surface border-border'}
            `}>
                {status === ProcessingStatus.PROCESSING && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface/80 backdrop-blur-sm z-20">
                        <div className="w-12 h-12 border-4 border-surface border-t-primary-500 rounded-full animate-spin"></div>
                        <p className="mt-4 text-xs text-content-low animate-pulse font-mono tracking-widest">DECRYPTING...</p>
                    </div>
                )}

                <textarea
                    ref={outputRef}
                    className={`w-full h-full p-6 md:p-8 bg-input/50 resize-none outline-none text-xl md:text-2xl leading-loose scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent
                        ${status === ProcessingStatus.ERROR ? 'text-red-400' : 'text-content-high'}`}
                    placeholder="البيانات المفككة ستظهر هنا..."
                    dir="rtl"
                    readOnly
                    value={status === ProcessingStatus.ERROR ? errorMessage || "حدث خطأ" : outputText}
                />
            </div>
             {/* Footer Stats */}
             <div className="flex justify-between px-3 text-[10px] text-content-low font-mono">
                <span>W: {outputStats.words}</span>
                <span>C: {outputStats.chars}</span>
            </div>
        </div>
      </div>

      {/* Security & Info Footer */}
      <div className="flex flex-col items-center gap-2 pt-6 opacity-60">
        <div className="flex items-center gap-1.5 text-[10px] text-content-low bg-surface px-3 py-1 rounded-full border border-border">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
             </svg>
             <span>بروتوكول آمن: لا يتم تخزين المدخلات.</span>
        </div>
      </div>

    </div>
  );
};

export default NormalizerMain;