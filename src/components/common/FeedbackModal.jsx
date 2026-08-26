import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export default function FeedbackModal({ isOpen, onClose, type = 'success', title, message, onConfirm, confirmText = 'OK' }) {
  if (!isOpen) return null;

  const icons = {
    success: <CheckCircle2 className="w-10 h-10 text-emerald-600 mb-2" />,
    error: <AlertTriangle className="w-10 h-10 text-rose-600 mb-2" />,
    warning: <AlertTriangle className="w-10 h-10 text-amber-600 mb-2" />,
    info: <Info className="w-10 h-10 text-[#02367B] mb-2" />
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 text-center space-y-3 shadow-xl border border-slate-100">
        <div className="flex justify-end">
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-col items-center">
          {icons[type]}
          <h3 className="text-sm font-extrabold text-slate-800">{title}</h3>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{message}</p>
        </div>

        <div className="pt-3">
          <button
            onClick={() => {
              if (onConfirm) onConfirm();
              onClose();
            }}
            className="w-full py-3 bg-[#02367B] hover:bg-blue-900 text-white font-bold rounded-xl text-xs transition shadow-md"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}