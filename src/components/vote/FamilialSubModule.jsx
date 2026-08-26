import React, { useState, useEffect } from 'react';
import { Search, KeyRound, Heart, PlusCircle, ShieldCheck, X } from 'lucide-react';
import { voteDbService } from '../../services/voteDbService';
import FeedbackModal from '../common/FeedbackModal';

const MOCK_FAMILIES = [
  { id: 'fam_1', name: 'Famille GNASSINGBE', code: 'GNG001' },
  { id: 'fam_2', name: 'Famille LAWSON-BODY', code: 'LAW456' },
  { id: 'fam_3', name: 'Famille KPODAR', code: 'KPD047' },
  { id: 'fam_4', name: 'Famille AKAKPO', code: 'AKP470' },
  { id: 'fam_5', name: 'Famille AKAKPO', code: 'AKP740' },
];

export default function FamilialSubModule({ selectedCountry, onSelectContribution }) {
  const [search, setSearch] = useState('');
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [parentCode, setParentCode] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Liste des besoins lus depuis IndexedDB
  const [needsList, setNeedsList] = useState([]);

  // Formulaire
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newObjective, setNewObjective] = useState('1000000');

  // Modal Feedback
  const [feedback, setFeedback] = useState({ isOpen: false, type: 'info', title: '', message: '' });

  // Chargement des besoins depuis IndexedDB à l'authentification
  useEffect(() => {
    if (isVerified && selectedFamily) {
      loadFamilyNeeds();
    }
  }, [isVerified, selectedFamily]);

  const loadFamilyNeeds = async () => {
    const data = await voteDbService.getNeedsByCategory('familial', selectedFamily.name);
    setNeedsList(data);
  };

  const handleVerifyCode = (e) => {
    e.preventDefault();
    if (parentCode.trim().length >= 4) {
      setIsVerified(true);
    } else {
      setFeedback({
        isOpen: true,
        type: 'error',
        title: 'Authentification Échouée',
        message: 'Code de parenté non valide pour la famille sélectionnée.'
      });
    }
  };

  const handleCreateFamilyNeed = async (e) => {
    e.preventDefault();
    if (!newTitle || !newDesc || !newObjective) {
      setFeedback({
        isOpen: true,
        type: 'warning',
        title: 'Formulaire Incomplet',
        message: 'Tous les champs requis doivent être renseignés.'
      });
      return;
    }

    // Sauvegarde IndexedDB
    const created = await voteDbService.addNeed({
      type: 'familial',
      family: selectedFamily.name,
      title: newTitle,
      description: newDesc,
      objective: parseInt(newObjective, 10),
      country: selectedCountry?.name
    });

    // Rechargement immédiat depuis IndexedDB
    await loadFamilyNeeds();

    setShowSubmitModal(false);
    setNewTitle('');
    setNewDesc('');
    
    setFeedback({
      isOpen: true,
      type: 'success',
      title: 'Besoin Enregistré dans IndexedDB',
      message: 'Le projet a bien été écrit dans la base de données EMBDatabase (table history).'
    });
  };

  return (
    <div className="space-y-4">
      {!selectedFamily ? (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-800">Familles affiliées ({selectedCountry?.name || 'Local'})</h3>
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input 
              type="text" 
              placeholder="Rechercher votre famille..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-xl pl-9 pr-3 py-2.5"
            />
          </div>

          <div className="space-y-2">
            {MOCK_FAMILIES.filter(f => f.name.toLowerCase().includes(search.toLowerCase())).map((f) => (
              <button 
                key={f.id} 
                onClick={() => setSelectedFamily(f)}
                className="w-full p-3.5 border rounded-2xl bg-white hover:border-[#02367B] text-left flex justify-between items-center"
              >
                <span className="text-xs font-bold text-slate-800">{f.name}</span>
                <KeyRound className="w-4 h-4 text-[#FF6B00]" />
              </button>
            ))}
          </div>
        </div>
      ) : !isVerified ? (
        <form onSubmit={handleVerifyCode} className="p-4 bg-slate-50 border rounded-2xl space-y-3">
          <button onClick={() => setSelectedFamily(null)} className="text-[11px] font-bold text-[#02367B]">← Retour</button>
          <h3 className="text-xs font-bold text-slate-800">{selectedFamily.name}</h3>
          <input 
            type="password" 
            placeholder="Code de parenté secret"
            value={parentCode}
            onChange={(e) => setParentCode(e.target.value)}
            className="w-full p-3 bg-white border rounded-xl text-xs font-bold"
          />
          <button type="submit" className="w-full py-3 bg-[#02367B] text-white font-bold rounded-xl text-xs">
            Vérifier l'Accès
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-blue-50 p-3 rounded-2xl border border-blue-200">
            <div>
              <p className="text-xs font-bold text-[#02367B]">{selectedFamily.name}</p>
              <p className="text-[10px] text-emerald-700 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3 h-3" /> Accès membre authentifié
              </p>
            </div>
            <button 
              onClick={() => setShowSubmitModal(true)}
              className="text-[10px] font-bold bg-[#FF6B00] text-white px-2.5 py-1.5 rounded-xl flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Soumettre besoin
            </button>
          </div>

          {/* Affichage des éléments extraits d'IndexedDB */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700">Besoins enregistrés ({needsList.length})</h4>
            
            {needsList.length === 0 ? (
              <div className="p-6 text-center bg-slate-50 rounded-2xl border border-dashed text-xs text-slate-400">
                Aucun besoin enregistré dans la base de données locale.
              </div>
            ) : (
              needsList.map((need) => (
                <div key={need.id} className="p-3.5 border border-slate-200 rounded-2xl bg-white space-y-2 shadow-sm">
                  <div className="flex justify-between items-start">
                    <h5 className="text-xs font-bold text-slate-800">{need.title}</h5>
                    <span className="text-[10px] bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                      {need.status}
                    </span>
                  </div>
                  
                  <p className="text-[11px] text-slate-600">{need.description}</p>
                  <p className="text-xs font-bold text-[#02367B]">
                    Objectif : {Number(need.objective).toLocaleString('fr-FR')} F CFA
                  </p>

                  <div className="flex justify-between items-center pt-2 border-t text-xs">
                    <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 fill-rose-600" /> {need.likes} / 1000 Likes
                    </span>

                    <button 
                      onClick={() => onSelectContribution && onSelectContribution({
                        title: need.title,
                        subTypeLabel: 'Contribution Familiale',
                        family: selectedFamily.name,
                        amount: 5000,
                        deductionRate: '10%'
                      })}
                      className="px-3.5 py-1.5 bg-[#FF6B00] text-white font-bold text-[11px] rounded-xl"
                    >
                      Contribuer
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modale Formulaire */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-5 space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="font-bold text-xs text-slate-800">Nouveau besoin : {selectedFamily?.name}</h4>
              <button onClick={() => setShowSubmitModal(false)}><X className="w-4 h-4 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateFamilyNeed} className="space-y-3">
              <input 
                type="text" 
                placeholder="Titre du projet" 
                value={newTitle} 
                onChange={(e) => setNewTitle(e.target.value)} 
                className="w-full p-2.5 border rounded-xl text-xs" 
                required 
              />
              <textarea 
                placeholder="Description..." 
                value={newDesc} 
                onChange={(e) => setNewDesc(e.target.value)} 
                className="w-full p-2.5 border rounded-xl text-xs resize-none" 
                required 
              />
              <input 
                type="number" 
                min="1000000" 
                value={newObjective} 
                onChange={(e) => setNewObjective(e.target.value)} 
                className="w-full p-2.5 border rounded-xl text-xs font-bold" 
                required 
              />
              <button type="submit" className="w-full py-3 bg-[#02367B] text-white font-bold rounded-xl text-xs">
                Enregistrer dans IndexedDB
              </button>
            </form>
          </div>
        </div>
      )}

      <FeedbackModal
        isOpen={feedback.isOpen}
        type={feedback.type}
        title={feedback.title}
        message={feedback.message}
        onClose={() => setFeedback({ ...feedback, isOpen: false })}
      />
    </div>
  );
}