import React from 'react';
import { ArrowRight } from 'lucide-react';
import EmbLogo from '../assets/emb.png';

export default function WelcomePage({ onStart }) {
  return (
    <div className="h-full bg-[#02367B] text-white flex flex-col justify-between p-6 relative overflow-hidden select-none">
      <div className="pt-8 flex justify-end z-10">
        <span className="bg-white/10 backdrop-blur-md text-white/90 text-xs px-3 py-1 rounded-full font-medium border border-white/10">
          EMB 2025 - 2026
        </span>
      </div>

      <div className="flex flex-col items-center text-center z-10 my-auto">
        {/* Conteneur de l'image du logo */}
        <div className="bg-white p-4 rounded-3xl shadow-2xl mb-8 w-44 h-44 flex items-center justify-center border border-white/20">
          <img 
            src={EmbLogo} 
            alt="EMB Group Logo" 
            className="w-full h-full object-contain"
          />
        </div>

        <span className="text-[#FF6B00] font-bold tracking-widest text-xs uppercase mb-2">
          AFRICA SERVICES
        </span>
        <h1 className="text-3xl font-extrabold text-white leading-tight mb-3">
          Vos services,<br/>partout en Afrique.
        </h1>
        <p className="text-blue-100/80 text-xs max-w-[280px] leading-relaxed">
          La passerelle simple et fiable entre vous, vos proches et votre territoire.
        </p>
      </div>

      <div className="pb-6 z-10">
        <button
          onClick={onStart}
          className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition active:scale-95"
        >
          <span>Commencer</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-center text-[11px] text-blue-200/60 mt-4 font-medium">
          Paiements sécurisés · Accès local
        </p>
      </div>
    </div>
  );
}