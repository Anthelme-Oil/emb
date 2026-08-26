import React, { useState, useEffect } from 'react';
import { HeartHandshake, ShieldAlert, Heart, X, CheckCircle2 } from 'lucide-react';
import { voteDbService } from '../../services/voteDbService';
import FeedbackModal from '../common/FeedbackModal';

const INITIAL_SOS_ITEMS = [
  { id: 'sos_1', name: 'Centre d\'Accueil Saint-Joseph', title: 'Fourniture de prothèses pour enfants', objective: 2000000, likes: 1120 },
  { id: 'sos_2', name: 'Awa M.', title: 'Prise en charge soins d\'urgence', objective: 1200000, likes: 650 },
];

export default function SOSSubModule({ onSelectSOSContribution }) {
  const [handicapCode, setHandicapCode] = useState('');
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  
  // État local des éléments
  const [sosItems, setSosItems] = useState(INITIAL_SOS_ITEMS);

  // Formulaire de soumission SOS
  const [sosName, setSosName] = useState('');
  const [sosDescription, setSosDescription] = useState('');
  const [sosObjective, setSosObjective] = useState('');

  // Gestion des notifications modales
  const [feedback, setFeedback] = useState({ isOpen: false, type: 'info', title: '', message: '' });

  // 1. Chargement des besoins SOS enregistrés dans IndexedDB au montage
  useEffect(() => {
    loadDbSosNeeds();
  }, []);

  const loadDbSosNeeds = async () => {
    try {
      const dbNeeds = await voteDbService.getNeedsByCategory('sos');
      if (dbNeeds && dbNeeds.length > 0) {
        // Fusionne les besoins dynamiques enregistrés en IndexedDB avec le mock initial
        setSosItems([...dbNeeds, ...INITIAL_SOS_ITEMS]);
      }
    } catch (error) {
      console.error('Erreur lors du chargement des besoins SOS:', error);
    }
  };

  const showFeedback = (type, title, message) => {
    setFeedback({ isOpen: true, type, title, message });
  };

  const handleValidateCode = (e) => {
    e.preventDefault();
    if (handicapCode.trim().length >= 3) {
      setIsFormModalOpen(true);
    } else {
      showFeedback('error', 'Code Invalide', 'Le code handicap saisi est incorrect ou non reconnu.');
    }
  };

  const handleSubmitSOS = async (e) => {
    e.preventDefault();
    if (!sosName || !sosDescription || !sosObjective) {
      showFeedback('warning', 'Champs Incomplets', 'Veuillez renseigner le nom, la description et l\'objectif financier.');
      return;
    }

    const newSos = {
      type: 'sos',
      handicapCode,
      name: sosName,
      title: sosName,
      description: sosDescription,
      objective: parseInt(sosObjective, 10),
    };

    // 2. Sauvegarde locale dans Dexie (IndexedDB)
    await voteDbService.addNeed(newSos);

    // 3. Rechargement des données fraîches depuis la base de données
    await loadDbSosNeeds();

    setIsFormModalOpen(false);
    setHandicapCode('');
    setSosName('');
    setSosDescription('');
    setSosObjective('');

    showFeedback(
      'success',
      'Demande SOS Enregistrée',
      'Votre demande d\'urgence a été stockée dans la base de données locale. Elle requiert 1 000 likes de la communauté pour validation administrative.'
    );
  };

  return (
    <div className="space-y-4">
      <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3">
        <HeartHandshake className="w-6 h-6 text-rose-600 shrink-0" />
        <div>
          <h3 className="text-xs font-bold text-slate-800">Soutien SOS & Personnes Démunies</h3>
          <p className="text-[10px] text-slate-500">Prise en charge d'urgence. Soumission soumise au code d'handicap.</p>
        </div>
      </div>

      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-600" />
          <h4 className="text-xs font-bold text-slate-800">Soumettre un besoin d'urgence</h4>
        </div>

        <form onSubmit={handleValidateCode} className="space-y-2">
          <label className="block text-[11px] text-slate-600">Entrez votre code d'handicap pour soumettre :</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Ex: HD-8820" 
              value={handicapCode}
              onChange={(e) => setHandicapCode(e.target.value)}
              className="flex-1 p-2.5 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
            />
            <button type="submit" className="px-4 bg-[#02367B] text-white text-xs font-bold rounded-xl hover:bg-blue-900 transition">
              Vérifier
            </button>
          </div>
        </form>
      </div>

      {/* Appels aux dons SOS */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-slate-700">Appels aux Dons SOS Actifs ({sosItems.length})</h4>
        
        {sosItems.map((item) => (
          <div key={item.id || `${item.title}-${item.date || ''}`} className="p-3.5 border border-slate-200 rounded-2xl bg-white space-y-2 shadow-sm">
            <div className="flex justify-between items-start">
              <h5 className="text-xs font-bold text-slate-800">{item.title}</h5>
              {item.status && (
                <span className="text-[9px] font-semibold bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full">
                  {item.status}
                </span>
              )}
            </div>

            <p className="text-[10px] text-slate-500">Bénéficiaire : {item.name}</p>
            
            {item.description && (
              <p className="text-[11px] text-slate-600 leading-relaxed">{item.description}</p>
            )}

            <p className="text-xs font-bold text-[#02367B]">
              Objectif : {Number(item.objective).toLocaleString('fr-FR')} F CFA
            </p>

            <div className="flex justify-between items-center pt-2 border-t border-slate-100">
              <span className="text-[10px] font-bold text-rose-600 flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-rose-600" /> {item.likes || 0} / 1000 Likes
              </span>

              <button 
                onClick={() => onSelectSOSContribution && onSelectSOSContribution({
                  title: item.title,
                  subTypeLabel: 'Soutien SOS',
                  amount: 2000,
                  deductionRate: '10%'
                })}
                className="px-3.5 py-1.5 bg-[#FF6B00] text-white font-bold text-[11px] rounded-xl shadow-sm hover:bg-orange-600"
              >
                Contribuer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modale Formulaire SOS */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-800">Soumettre un besoin SOS</h3>
              </div>
              <button onClick={() => setIsFormModalOpen(false)} className="p-1 text-slate-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitSOS} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Nom du bénéficiaire / Intitulé *</label>
                <input 
                  type="text" 
                  placeholder="Ex: Prise en charge médicale" 
                  value={sosName}
                  onChange={(e) => setSosName(e.target.value)}
                  className="w-full p-3 border rounded-xl text-xs bg-slate-50"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Description détaillée *</label>
                <textarea 
                  rows="3"
                  placeholder="Détails du besoin urgent..." 
                  value={sosDescription}
                  onChange={(e) => setSosDescription(e.target.value)}
                  className="w-full p-3 border rounded-xl text-xs bg-slate-50 resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Objectif financier (F CFA) *</label>
                <input 
                  type="number" 
                  placeholder="Ex: 1500000" 
                  value={sosObjective}
                  onChange={(e) => setSosObjective(e.target.value)}
                  className="w-full p-3 border rounded-xl text-xs font-bold bg-slate-50"
                  required
                />
              </div>

              <div className="pt-2 flex gap-2">
                <button type="button" onClick={() => setIsFormModalOpen(false)} className="flex-1 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs">
                  Annuler
                </button>
                <button type="submit" className="flex-1 py-3 bg-[#FF6B00] text-white font-bold rounded-xl text-xs shadow-md">
                  Enregistrer 
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modale de Feedback Customisée */}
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