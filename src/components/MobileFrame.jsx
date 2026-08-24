import React from 'react';

export default function MobileFrame({ children }) {
  return (
    <div className="w-full min-h-screen bg-white sm:bg-slate-900 sm:flex sm:justify-center sm:items-center sm:p-4">
      <div className="w-full h-dvh sm:w-[390px] sm:h-[844px] bg-white sm:rounded-[48px] sm:shadow-2xl sm:border-[10px] sm:border-slate-800 flex flex-col relative overflow-hidden">
        {/* Dynamic Island Notch - Uniquement visible en mode émulateur sur PC */}
        <div className="hidden sm:block absolute top-2.5 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-black rounded-full z-50 pointer-events-none"></div>
        {children}
      </div>
    </div>
  );
}