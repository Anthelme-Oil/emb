import React, { useState } from 'react';
import ReactCountryFlag from 'react-country-flag';
import HeaderBar from '../components/HeaderBar';
import { 
  CONTINENTS, 
  COUNTRIES, 
  REGIONS, 
  PREFECTURES, 
  MOBILE_NETWORKS 
} from '../services/mockData';
import { dbService } from '../services/dbService';
import { 
  Globe, 
  Search, 
  ChevronRight, 
  CheckCircle2, 
  CreditCard, 
  Smartphone, 
  Lock, 
  ArrowRight,
  Upload
} from 'lucide-react';

export default function FlowManager({ initialService, initialData, onComplete, onCancel }) {
  const [step, setStep] = useState(initialData ? 'details' : 'continent');

  // Géographie
  const [selectedContinent, setSelectedContinent] = useState(
    initialData ? CONTINENTS.find(c => c.name === initialData.continent) : CONTINENTS[0]
  );
  const [selectedCountry, setSelectedCountry] = useState(
    initialData ? { name: initialData.country, code: initialData.countryCode || 'TG', id: initialData.countryCode || 'TG' } : COUNTRIES['AF'][0]
  );
  const [selectedRegion, setSelectedRegion] = useState(initialData ? { name: initialData.region } : null);
  const [selectedPrefecture, setSelectedPrefecture] = useState(initialData ? { name: initialData.prefecture } : null);
  const [selectedCommune, setSelectedCommune] = useState(initialData?.commune || '');

  // Métier / Choix de service
  const [subType, setSubType] = useState(initialService?.subTypes?.[0]?.id || '');
  const [serviceDetails, setServiceDetails] = useState({});
  const [amount, setAmount] = useState('1000');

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

  const calculatePubAmount = (days) => {
    const ratePerDay = 2000;
    const d = parseInt(days, 10) || 1;
    setAmount((d * ratePerDay).toString());
  };

  const handleFinalPayment = async () => {
    const title = `${initialService?.title || 'Service'} - ${selectedCountry?.name}`;

    const paymentInfo = paymentMethod === 'mobile_money' 
      ? { network: mobileNetwork, phone: phoneNumber }
      : { cardMasked: `**** **** **** ${cardDetails.number.slice(-4)}`, expiry: cardDetails.expiry };

    await dbService.saveAction({
      title,
      serviceId: initialService?.id || 'vote',
      subType,
      country: selectedCountry?.name,
      countryCode: selectedCountry?.code,
      continent: selectedContinent?.name,
      region: selectedRegion?.name,
      prefecture: selectedPrefecture?.name,
      commune: selectedCommune,
      serviceDetails,
      paymentMethod,
      paymentDetails: paymentInfo,
      amount: parseInt(amount, 10) || 1000
    });

    setStep('success');
  };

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
              step === 'details' ? `Option - ${initialService?.title}` :
              'Règlement'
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

      {/* CONTINENT / PAYS / REGION / PREFECTURE */}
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
            Continuer
          </button>
        </div>
      )}

      {/* FORMULAIRES SPÉCIFIQUES POUR CHAQUE SERVICE */}
      {step === 'details' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="bg-slate-50 p-3 rounded-2xl border text-xs">
            <p className="font-bold text-slate-800">Service : {initialService?.title}</p>
            <p className="text-slate-500">{selectedCountry?.name} / {selectedPrefecture?.name}</p>
          </div>

          {/* Choix du sous-type */}
          {initialService?.subTypes && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Type de besoin</label>
              <select 
                value={subType} 
                onChange={(e) => setSubType(e.target.value)}
                className="w-full p-3 border rounded-xl text-xs font-semibold bg-white"
              >
                {initialService.subTypes.map(st => (
                  <option key={st.id} value={st.id}>{st.label}</option>
                ))}
              </select>
            </div>
          )}

          {/* 1. VOTE */}
          {initialService?.id === 'vote' && (
            <div className="space-y-3">
              {subType === 'vote_inter_pays' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Votre vote pour le pays</label>
                  <input type="text" readOnly value={`Soutien à l'équipe national : ${selectedCountry?.name}`} className="w-full p-3 bg-slate-100 border rounded-xl text-xs font-bold text-slate-700" />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nom du candidat / Numéro du choix</label>
                  <input type="text" placeholder="Ex: Candidat N° 04 - Koffi" onChange={(e) => setServiceDetails({ ...serviceDetails, candidate: e.target.value })} className="w-full p-3 border rounded-xl text-xs bg-slate-50" />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nombre de voix à acheter (1 vote = 100 F)</label>
                <input type="number" min="1" onChange={(e) => { const votes = e.target.value; setServiceDetails({ ...serviceDetails, votes }); setAmount((votes * 100).toString()); }} placeholder="Ex: 10" className="w-full p-3 border rounded-xl text-xs font-bold bg-slate-50" />
              </div>
            </div>
          )}

          {/* 2. PUBLICITÉ */}
          {initialService?.id === 'publicite' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom de l'événement ou produit</label>
                <input type="text" placeholder="Ex: Concert Akwaba 2026" onChange={(e) => setServiceDetails({ ...serviceDetails, title: e.target.value })} className="w-full p-3 border rounded-xl text-xs bg-slate-50" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Affiche / Logo (Fichier)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                  <span className="text-[11px] text-slate-500">Cliquez pour ajouter l'affiche (.jpg, .png)</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Durée de la pub (en jours)</label>
                <input type="number" min="1" placeholder="Ex: 5 jours" onChange={(e) => { const days = e.target.value; setServiceDetails({ ...serviceDetails, days }); calculatePubAmount(days); }} className="w-full p-3 border rounded-xl text-xs font-bold bg-slate-50" />
              </div>
            </div>
          )}

          {/* 3. ACHATS WIFI */}
          {initialService?.id === 'wifi' && (
            <div className="space-y-3">
              {subType === 'wifi_placement' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Adresse exacte du site à équiper</label>
                    <input type="text" placeholder="Ex: Face Université de Lomé" onChange={(e) => setServiceDetails({ ...serviceDetails, address: e.target.value })} className="w-full p-3 border rounded-xl text-xs bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Frais d'étude de faisabilité</label>
                    <input type="text" readOnly value="5 000 F CFA" className="w-full p-3 bg-slate-100 border rounded-xl text-xs font-bold" />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Numéro de téléphone / Identifiant Box</label>
                    <input type="text" placeholder="Ex: 90010203" onChange={(e) => setServiceDetails({ ...serviceDetails, accountId: e.target.value })} className="w-full p-3 border rounded-xl text-xs bg-slate-50" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Forfait Choisi</label>
                    <select onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border rounded-xl text-xs font-semibold bg-white">
                      <option value="500">Pass Jour - 500 F</option>
                      <option value="2000">Pass Semaine - 2 000 F</option>
                      <option value="10000">Pass Mois - 10 000 F</option>
                    </select>
                  </div>
                </>
              )}
            </div>
          )}

          {/* 4. IMPOTS & PROGRAMME */}
          {(initialService?.id === 'impots' || initialService?.id === 'programme') && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Identifiant / Référence client</label>
                <input type="text" placeholder="Ex: NIF ou Matrice 2026" onChange={(e) => setServiceDetails({ ...serviceDetails, ref: e.target.value })} className="w-full p-3 border rounded-xl text-xs bg-slate-50" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Montant à régler (F CFA)</label>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border rounded-xl text-sm font-bold bg-slate-50" />
              </div>
            </div>
          )}

          <button onClick={() => setStep('payment')} className="w-full py-4 bg-[#FF6B00] text-white font-bold rounded-2xl shadow-lg text-xs flex items-center justify-center gap-2">
            <span>Passer au Règlement ({amount} F CFA)</span>
            <CreditCard className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* RÈGLEMENT PAIMENT SPÉCIFIQUE */}
      {step === 'payment' && (
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          <div className="text-center py-3 bg-blue-50/50 rounded-2xl border border-blue-100">
            <p className="text-xs text-slate-500">Total à payer</p>
            <p className="text-2xl font-black text-[#02367B]">{amount} F CFA</p>
          </div>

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

          {/* Formulaire Mobile Money */}
          {paymentMethod === 'mobile_money' && (
            <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Réseau Disponible</label>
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

          {/* Formulaire Carte bancaire */}
          {paymentMethod === 'visa' && (
            <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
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
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">CVC / Cryptogramme</label>
                  <input type="password" placeholder="123" maxLength="3" value={cardDetails.cvc} onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })} className="w-full p-2.5 bg-white border rounded-xl text-xs font-bold" />
                </div>
              </div>
            </div>
          )}

          <button onClick={handleFinalPayment} className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-lg text-xs flex items-center justify-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Valider et Payer ({amount} F)</span>
          </button>
        </div>
      )}

      {/* SUCCÈS */}
      {step === 'success' && (
        <div className="h-full bg-white flex flex-col items-center justify-center p-6 text-center">
          <CheckCircle2 className="w-16 h-16 text-emerald-600 mb-4" />
          <h2 className="text-xl font-black text-slate-800 mb-2">Paiement Réussi !</h2>
          <p className="text-xs text-slate-500 mb-6">Action enregistrée localement dans IndexedDB.</p>
          <button onClick={onComplete} className="w-full py-3.5 bg-[#02367B] text-white font-bold rounded-2xl text-xs">
            Retour au Tableau de Bord
          </button>
        </div>
      )}
    </div>
  );
}