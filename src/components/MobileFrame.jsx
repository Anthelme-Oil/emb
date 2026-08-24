import React from 'react';

export default function MobileFrame({ children }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 sm:p-4">
      <div className="w-full h-dvh sm:w-[390px] sm:h-[844px] bg-white sm:rounded-[48px] shadow-2xl sm:border-[10px] sm:border-slate-800 flex flex-col relative overflow-hidden">
        {/* Dynamic Island Notch - Masquée sur mobile réel */}
        <div className="hidden sm:block absolute top-2.5 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-black rounded-full z-50 pointer-events-none"></div>
        {children}
      </div>
    </div>
  );
}