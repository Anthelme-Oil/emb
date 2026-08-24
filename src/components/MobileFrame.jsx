import React from 'react';

export default function MobileFrame({ children }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-900 p-4">
      <div className="w-[390px] h-[844px] bg-white rounded-[48px] shadow-2xl border-[10px] border-slate-800 flex flex-col relative overflow-hidden">
        {/* Dynamic Island Notch */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-black rounded-full z-50"></div>
        {children}
      </div>
    </div>
  );
}