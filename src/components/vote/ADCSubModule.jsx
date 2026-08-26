import React, { useState } from 'react';
import { Trophy, CheckCircle, Clock, PauseCircle, PlayCircle, HeartHandshake } from 'lucide-react';

const MOCK_ADC_VOTES = [
  { id: 'adc_1', title: 'Challenge Innovation Tech 2026', status: 'en_cours', totalVotes: 1420, country: 'Togo' },
  { id: 'adc_2', title: 'Prix de la Culture Africaine', status: 'en_cours', totalVotes: 850, country: 'Bénin' },
  { id: 'adc_3', title: 'Challenge Jeunes Entrepreneurs', status: 'a_venir', totalVotes: 0, country: 'Sénégal' },
  { id: 'adc_4', title: 'Éco-Initiative Ouest-Africaine', status: 'termine', totalVotes: 5200, country: 'Cameroun' },
];

export default function ADCSubModule({ onSelectVote }) {
  const [selectedVote, setSelectedVote] = useState(null);
  const [amountInput, setAmountInput] = useState('');

  // Règle métier : 1 vote = 1000 F. Calcul du nombre de votes et reliquat
  const numericAmount = parseInt(amountInput, 10) || 0;
  const calculatedVotes = Math.floor(numericAmount / 1000);
  const remainder = numericAmount % 1000;
  const neededForNext = remainder > 0 ? 1000 - remainder : 0;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'en_cours': return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><PlayCircle className="w-3 h-3"/> En cours</span>;
      case 'termine': return <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Terminé</span>;
      case 'en_pause': return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><PauseCircle className="w-3 h-3"/> En pause</span>;
      case 'a_venir': return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><Clock className="w-3 h-3"/> À venir</span>;
      default: return null;
    }
  };

  return (
    <div className="space-y-4">
      {!selectedVote ? (
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl flex items-center gap-3">
            <Trophy className="w-6 h-6 text-[#02367B]" />
            <div>
              <h3 className="text-xs font-bold text-slate-800">African Development Challenge</h3>
              <p className="text-[10px] text-slate-500">Votes monétaires inter-pays (1 Vote = 1 000 F CFA)</p>
            </div>
          </div>

          <div className="space-y-2">
            {MOCK_ADC_VOTES.map((item) => (
              <div 
                key={item.id}
                onClick={() => item.status !== 'a_venir' && setSelectedVote(item)}
                className={`p-3.5 border rounded-2xl transition ${
                  item.status === 'a_venir' ? 'opacity-60 bg-slate-50 cursor-not-allowed' : 'bg-white hover:border-[#02367B] cursor-pointer'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
                  {getStatusBadge(item.status)}
                </div>
                <div className="flex justify-between items-center text-[11px] text-slate-500">
                  <span>Pays: <strong>{item.country}</strong></span>
                  {/* Affichage du nombre de votes sans jamais exposer la somme globale */}
                  {item.status !== 'a_venir' && (
                    <span className="font-semibold text-[#02367B] bg-blue-50 px-2 py-0.5 rounded-lg">
                      {item.totalVotes} vote(s) exprimé(s)
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setSelectedVote(null)} 
            className="text-[11px] font-bold text-[#02367B] hover:underline"
          >
            ← Choisir un autre challenge
          </button>

          <div>
            <h3 className="text-sm font-bold text-slate-800">{selectedVote.title}</h3>
            <p className="text-xs text-slate-500">Vote monétaire pour le/la {selectedVote.country}</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Montant à voter (F CFA)</label>
            <input 
              type="number" 
              placeholder="Ex: 5000, 1200, 800..." 
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full p-3 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
            />
          </div>

          {/* Calcul dynamique explicatif */}
          {numericAmount > 0 && (
            <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1">
              <p className="text-slate-700 font-semibold">
                Équivalent : <span className="text-[#FF6B00] font-extrabold">{calculatedVotes} Vote(s)</span>
              </p>
              {remainder > 0 && (
                <p className="text-[11px] text-slate-500">
                  Reliquat : <strong>{remainder} F CFA</strong>. Il manque <strong>{neededForNext} F CFA</strong> pour valider +1 vote supplémentaire. Le reliquat sera automatiquement crédité pour compléter.
                </p>
              )}
            </div>
          )}

          <button
            disabled={numericAmount <= 0}
            onClick={() => onSelectVote({
              voteId: selectedVote.id,
              title: selectedVote.title,
              subTypeLabel: 'Vote ADC',
              amount: numericAmount,
              calculatedVotes,
              remainder
            })}
            className="w-full py-3.5 bg-[#FF6B00] disabled:bg-slate-300 text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 shadow-md"
          >
            <HeartHandshake className="w-4 h-4" />
            <span>Confirmer le vote ({numericAmount} F CFA)</span>
          </button>
        </div>
      )}
    </div>
  );
}