import React, { useState, useEffect } from 'react';
import { SERVICES } from '../services/mockData';
import { dbService } from '../services/dbService';
import { History, Search, ArrowRightCircle } from 'lucide-react';

export default function DashboardPage({ onSelectService, onReuseAction }) {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dbService.getRecentHistory(search).then(setHistory);
  }, [search]);

  return (
    <div className="h-full bg-slate-50 flex flex-col overflow-y-auto">
      <div className="pt-10 pb-4 px-5 bg-white border-b border-gray-100 flex items-center justify-between sticky top-0 z-20">
        <div>
          <p className="text-xs text-slate-400 font-medium">Bienvenue sur EMB</p>
          <h2 className="text-lg font-bold text-slate-800">Services Nationaux</h2>
        </div>
        <span className="w-9 h-9 rounded-full bg-blue-50 text-[#02367B] flex items-center justify-center font-bold text-xs">
          EMB
        </span>
      </div>

      <div className="p-5 space-y-6">
        {/* Grille des services */}
        <div className="grid grid-cols-2 gap-3">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => onSelectService(s)}
              className={`${s.color} border p-4 rounded-2xl text-left transition hover:shadow-md flex flex-col justify-between h-32 relative`}
            >
              <h4 className="font-bold text-base leading-snug">{s.title}</h4>
              <p className="text-[11px] opacity-80 line-clamp-2">{s.desc}</p>
            </button>
          ))}
        </div>

        {/* Bloc IndexedDB Historique */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-[#02367B]" />
              <h3 className="font-bold text-slate-800 text-sm">Historique (IndexDB)</h3>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">5 récents</span>
          </div>

          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Rechercher une action..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => onReuseAction(item)}
                className="p-3 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-slate-100 flex items-center justify-between cursor-pointer transition"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{item.countryFlag || '🌍'}</span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">{item.title}</p>
                    <p className="text-[10px] text-slate-400">{item.date} · {item.amount} F</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[#FF6B00] text-xs font-semibold">
                  <span>Refaire</span>
                  <ArrowRightCircle className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}