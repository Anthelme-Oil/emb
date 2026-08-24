import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function HeaderBar({ title, onBack }) {
  return (
    <div className="pt-10 pb-3 px-4 bg-white border-b border-gray-100 flex items-center justify-between sticky top-0 z-20">
      <button 
        onClick={onBack}
        className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 hover:bg-slate-200 transition"
      >
        <ArrowLeft className="w-5 h-5" />
      </button>
      
      <h2 className="font-bold text-slate-800 text-sm truncate max-w-[200px] text-center">{title}</h2>
      
      <span className="text-[10px] font-bold bg-blue-50 text-[#02367B] px-2 py-0.5 rounded-full border border-blue-200">
        EMB
      </span>
    </div>
  );
}