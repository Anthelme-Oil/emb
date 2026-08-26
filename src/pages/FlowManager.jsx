import React, { useState } from 'react';
import ReactCountryFlag from 'react-country-flag';
import HeaderBar from '../components/HeaderBar';
import ADCSubModule from '../components/vote/ADCSubModule';
import FamilialSubModule from '../components/vote/FamilialSubModule';
import SOSSubModule from '../components/vote/SOSSubModule';
import { 
  CONTINENTS, 
  COUNTRIES, 
  REGIONS, 
  PREFECTURES, 
  MOBILE_NETWORKS 
} from '../services/mockData';
import { dbService } from '../services/dbService';
import { 
  ChevronRight, 
  CheckCircle2, 
  CreditCard, 
  Smartphone, 
  Lock, 
  Info
} from 'lucide-react';

export default function FlowManager({ initialService, initialData, onComplete, onCancel }) {
  const [step, setStep] = useState(initialData ? 'details' : 'continent');

  // Géographie
  const [selectedContinent, setSelectedContinent] = useState(CONTINENTS[0]);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES['AF'][0]);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedPrefecture, setSelectedPrefecture] = useState(null);
  const [selectedCommune, setSelectedCommune] = useState('');

  // Service Vote - Sélection du volet : 'adc' | 'familial' | 'sos'
  const [voteVolet, setVoteVolet] = useState('adc');
  const [selectedVoteItem, setSelectedVoteItem] = useState(null);

  // Paiement
  const [paymentMethod, setPaymentMethod] = useState('mobile_money');
  const [mobileNetwork, setMobileNetwork] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });

  const getProgress = () => {
    switch (step) {
      case 'continent': return 15;
      case 'country': return 30;
      case 'region': return 45;
      case 'prefecture': return 60;
      case 'details': return 80;
      case 'payment': return 100;
      default: return 0;
    }
  };

  const handleVoteSelection = (voteData) => {
    setSelectedVoteItem(voteData);
    setStep('payment');
  };

  const handleFinalPayment = async () => {
    const title = `${initialService?.title || 'Vote'} - ${selectedVoteItem?.title || selectedCountry?.name}`;

    await dbService.saveAction({
      title,
      serviceId: 'vote',
      subType: voteVolet,
      country: selectedCountry?.name,
      countryCode: selectedCountry?.code,
      continent: selectedContinent?.name,
      region: selectedRegion?.name,
      prefecture: selectedPrefecture?.name,
      commune: selectedCommune,
      serviceDetails: selectedVoteItem,
      paymentMethod,
      amount: selectedVoteItem?.amount || 1000
    });

    setStep('success');
  };

  const currentAmount = selectedVoteItem?.amount || 1000;
  const platformFee = voteVolet !== 'adc' ? Math.round(currentAmount * 0.10) : 0;
  const netAmount = currentAmount - platformFee;

  return (
    <div className="h-full bg-white flex flex-col">
      {step !== 'success' && (
        <>
          <HeaderBar
            title={
              step === 'continent' ? 'Sélectionnez un continent' :
              step === 'country' ? 'Sélectionnez un pays' :
              step === 'region' ? 'Région' :
              step === 'prefecture' ? 'Préfecture & Commune' :
              step === 'details' ? `Volets ${initialService?.title}` :
              'Règlement Sécurisé'
            }
            onBack={() => {
              if (step === 'continent') onCancel();
              else if (step === 'country') setStep('continent');
              else if (step === 'region') setStep('country');
              else if (step === 'prefecture') setStep('region');
              else if (step === 'details') setStep('prefecture');
              else if (step === 'payment') setStep('details');
            }}
          />
          <div className="w-full bg-slate-100 h-1.5 overflow-hidden">
            <div className="bg-[#FF6B00] h-full transition-all duration-300" style={{ width: `${getProgress()}%` }}></div>
          </div>
        </>
      )}

      {/* ETAPES GEOGRAPHIQUES */}
      {step === 'continent' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-2">
          {CONTINENTS.map(c => (
            <button key={c.id} onClick={() => { setSelectedContinent(c); setStep('country'); }} className="w-full p-3.5 border rounded-2xl flex justify-between items-center text-sm font-semibold text-slate-800">
              <span>{c.name}</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          ))}
        </div>
      )}

      {step === 'country' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-2">
          {COUNTRIES['AF'].map(c => (
            <button key={c.id} onClick={() => { setSelectedCountry(c); setStep('region'); }} className="w-full p-3.5 border rounded-2xl flex items-center gap-3 text-sm font-semibold text-slate-800">
              <ReactCountryFlag countryCode={c.code} svg style={{ width: '1.5em', height: '1.5em' }} />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      )}

      {step === 'region' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-2">
          {(REGIONS[selectedCountry?.id] || REGIONS['TG']).map(r => (
            <button key={r.code} onClick={() => { setSelectedRegion(r); setStep('prefecture'); }} className="w-full p-3.5 border rounded-2xl flex justify-between items-center text-sm font-semibold text-slate-800">
              <span>{r.name}</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          ))}
        </div>
      )}

      {step === 'prefecture' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="space-y-2">
            {PREFECTURES['MA'].map(p => (
              <button key={p.name} onClick={() => setSelectedPrefecture(p)} className={`w-full p-3 border rounded-xl text-left text-xs ${selectedPrefecture?.name === p.name ? 'border-[#02367B] bg-blue-50 font-bold' : ''}`}>
                Préfecture du {p.name}
              </button>
            ))}
          </div>

          {selectedPrefecture && (
            <div className="grid grid-cols-2 gap-2">
              {selectedPrefecture.communes.map(c => (
                <button key={c} onClick={() => setSelectedCommune(c)} className={`p-2.5 border rounded-xl text-xs font-semibold ${selectedCommune === c ? 'bg-[#FF6B00] text-white' : ''}`}>
                  {c}
                </button>
              ))}
            </div>
          )}

          <button disabled={!selectedPrefecture || !selectedCommune} onClick={() => setStep('details')} className="w-full py-3.5 bg-[#02367B] text-white font-bold rounded-2xl text-xs">
            Continuer vers le Service Vote
          </button>
        </div>
      )}

      {/* DETAILS SERVICE VOTE AVEC LES 3 VOLETS */}
      {step === 'details' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {/* Menu Onglets Volets */}
          <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-2xl">
            <button 
              onClick={() => setVoteVolet('adc')}
              className={`py-2 text-[11px] font-bold rounded-xl transition ${voteVolet === 'adc' ? 'bg-[#02367B] text-white shadow' : 'text-slate-600'}`}
            >
              1. ADC
            </button>
            <button 
              onClick={() => setVoteVolet('familial')}
              className={`py-2 text-[11px] font-bold rounded-xl transition ${voteVolet === 'familial' ? 'bg-[#02367B] text-white shadow' : 'text-slate-600'}`}
            >
              2. Familial
            </button>
            <button 
              onClick={() => setVoteVolet('sos')}
              className={`py-2 text-[11px] font-bold rounded-xl transition ${voteVolet === 'sos' ? 'bg-[#02367B] text-white shadow' : 'text-slate-600'}`}
            >
              3. SOS
            </button>
          </div>

          {voteVolet === 'adc' && <ADCSubModule onSelectVote={handleVoteSelection} />}
          {voteVolet === 'familial' && <FamilialSubModule selectedCountry={selectedCountry} onSelectContribution={handleVoteSelection} />}
          {voteVolet === 'sos' && <SOSSubModule onSelectSOSContribution={handleVoteSelection} />}
        </div>
      )}

      {/* RÈGLEMENT FINAL */}
      {step === 'payment' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="text-center py-3 bg-blue-50/50 rounded-2xl border border-blue-100 space-y-1">
            <p className="text-xs text-slate-500">Montant total versé</p>
            <p className="text-2xl font-black text-[#02367B]">{currentAmount.toLocaleString('fr-FR')} F CFA</p>
          </div>

          {/* Message clair et professionnel pour la déduction des 10 % */}
          {voteVolet !== 'adc' && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-2.5 text-xs text-[#02367B]">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed text-[11px]">
                <strong>Transparence de traitement :</strong> Conformément à nos conditions d'utilisation, des frais administratifs et d'infrastructure de <strong>10% ({platformFee} F CFA)</strong> sont retenus. La contribution nette transmise au projet est de <strong>{netAmount} F CFA</strong>.
              </p>
            </div>
          )}

          <div className="space-y-2">
            <button onClick={() => setPaymentMethod('mobile_money')} className={`w-full p-3.5 rounded-2xl border flex items-center justify-between ${paymentMethod === 'mobile_money' ? 'border-[#02367B] bg-blue-50' : ''}`}>
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-[#FF6B00]" />
                <span className="text-xs font-bold">Mobile Money ({selectedCountry?.name})</span>
              </div>
            </button>

            <button onClick={() => setPaymentMethod('visa')} className={`w-full p-3.5 rounded-2xl border flex items-center justify-between ${paymentMethod === 'visa' ? 'border-[#02367B] bg-blue-50' : ''}`}>
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-bold">Carte Visa / Mastercard</span>
              </div>
            </button>
          </div>

          {paymentMethod === 'mobile_money' && (
            <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Réseau Opérateur</label>
                <select value={mobileNetwork} onChange={(e) => setMobileNetwork(e.target.value)} className="w-full p-2.5 bg-white border rounded-xl text-xs font-semibold">
                  <option value="">Sélectionner l'opérateur</option>
                  {(MOBILE_NETWORKS[selectedCountry?.code] || ['Mobile Money Local']).map(net => (
                    <option key={net} value={net}>{net}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Numéro de Téléphone</label>
                <input type="tel" placeholder="Ex: 90 00 00 00" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full p-2.5 bg-white border rounded-xl text-xs font-bold" />
              </div>
            </div>
          )}

          {paymentMethod === 'visa' && (
            <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Numéro de carte</label>
                <input type="text" placeholder="4000 0000 0000 0000" maxLength="19" value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })} className="w-full p-2.5 bg-white border rounded-xl text-xs font-bold" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Date exp. (MM/YY)</label>
                  <input type="text" placeholder="12/28" maxLength="5" value={cardDetails.expiry} onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })} className="w-full p-2.5 bg-white border rounded-xl text-xs font-bold" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">CVC</label>
                  <input type="password" placeholder="123" maxLength="3" value={cardDetails.cvc} onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })} className="w-full p-2.5 bg-white border rounded-xl text-xs font-bold" />
                </div>
              </div>
            </div>
          )}

          <button onClick={handleFinalPayment} className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-lg text-xs flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Valider et Payer ({currentAmount.toLocaleString('fr-FR')} F)</span>
          </button>
        </div>
      )}

      {/* SUCCÈS */}
      {step === 'success' && (
        <div className="h-full bg-white flex flex-col items-center justify-center p-6 text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-600 mb-4" />
          <h2 className="text-xl font-black text-slate-800 mb-2">Vote / Contribution Réussi !</h2>
          <p className="text-xs text-slate-500 mb-6">Action enregistrée dans la base de données IndexedDB.</p>
          <button onClick={onComplete} className="w-full py-3.5 bg-[#02367B] text-white font-bold rounded-2xl text-xs">
            Retour au Tableau de Bord
          </button>
        </div>
      )}
    </div>
  );
}