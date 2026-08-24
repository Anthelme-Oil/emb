export const SERVICES = [
  { 
    id: 'vote', 
    title: 'Vote', 
    desc: 'Campagne inter-pays, Élections locales', 
    color: 'bg-blue-100 border-blue-300 text-blue-800', 
    icon: 'CheckSquare',
    subTypes: [
      { id: 'vote_inter_pays', label: 'Campagne Inter-Pays (Ex: Représenter le Togo)' },
      { id: 'vote_national', label: 'Élection Nationale (Choix de candidat)' }
    ]
  },
  { 
    id: 'programme', 
    title: 'Programme', 
    desc: 'Éducation, Sport, Divertissement', 
    color: 'bg-emerald-100 border-emerald-300 text-emerald-800', 
    icon: 'Box',
    subTypes: [
      { id: 'prog_education', label: 'Formation / Éducation' },
      { id: 'prog_sport', label: 'Événement Sportif' },
      { id: 'prog_divertissement', label: 'Divertissement / Culture' }
    ]
  },
  { 
    id: 'publicite', 
    title: 'Publicité', 
    desc: 'Booster événement, Promos', 
    color: 'bg-amber-100 border-amber-300 text-amber-800', 
    icon: 'Rss',
    subTypes: [
      { id: 'pub_booster_event', label: 'Booster un Événement' },
      { id: 'pub_promotion', label: 'Annonce / Promotion Commerciale' }
    ]
  },
  { 
    id: 'impots', 
    title: 'Impôts & Taxes', 
    desc: 'Boutique, Foncier, Patente', 
    color: 'bg-purple-100 border-purple-300 text-purple-800', 
    icon: 'FileText',
    subTypes: [
      { id: 'impot_patente', label: 'Patente / Taxe Pro' },
      { id: 'impot_foncier', label: 'Taxe Foncière' },
      { id: 'impot_boutique', label: 'Taxe Boutique / Marché' }
    ]
  },
  { 
    id: 'wifi', 
    title: 'Achats Wifi', 
    desc: 'Placement, Pass Local, Abonnement', 
    color: 'bg-cyan-100 border-cyan-300 text-cyan-800', 
    icon: 'Wifi',
    subTypes: [
      { id: 'wifi_pass', label: 'Achat de Pass Internet' },
      { id: 'wifi_placement', label: 'Demande de Placement Borne Wifi' },
      { id: 'wifi_abonnement', label: 'Abonnement Mensuel Wifi' }
    ]
  },
];

export const MOBILE_NETWORKS = {
  'TG': ['TMoney (Togocom)', 'Flooz (Moov Togo)'],
  'CM': ['MTN Mobile Money', 'Orange Money'],
  'BJ': ['MTN MoMo', 'Celtiis Cash', 'Moov Money'],
  'BF': ['Orange Money', 'Moov Money'],
  'GH': ['MTN Mobile Money', 'Telecel Cash'],
  'SN': ['Wave', 'Orange Money', 'Free Money']
};

export const CONTINENTS = [
  { id: 'AF', name: 'Afrique', count: '54 pays' },
  { id: 'EU', name: 'Europe', count: '44 pays' },
  { id: 'AM', name: 'Amérique', count: '35 pays' },
  { id: 'AS', name: 'Asie', count: '49 pays' },
  { id: 'OC', name: 'Océanie', count: '14 pays' },
];

export const COUNTRIES = {
  'AF': [
    { id: 'TG', code: 'TG', name: 'Togo', popular: true },
    { id: 'CM', code: 'CM', name: 'Cameroun', popular: true },
    { id: 'BJ', code: 'BJ', name: 'Bénin', popular: false },
    { id: 'BF', code: 'BF', name: 'Burkina Faso', popular: false },
    { id: 'GH', code: 'GH', name: 'Ghana', popular: false },
    { id: 'SN', code: 'SN', name: 'Sénégal', popular: false },
  ]
};

export const REGIONS = {
  'TG': [
    { code: 'MA', name: 'Maritime', prefecturesCount: 8 },
    { code: 'PL', name: 'Plateaux', prefecturesCount: 12 },
    { code: 'CE', name: 'Centrale', prefecturesCount: 5 },
    { code: 'KA', name: 'Kara', prefecturesCount: 7 },
    { code: 'SA', name: 'Savanes', prefecturesCount: 7 },
  ]
};

export const PREFECTURES = {
  'MA': [
    { name: 'Golfe', communes: ['Golfe 1', 'Golfe 2', 'Golfe 3', 'Golfe 4', 'Golfe 5', 'Golfe 6', 'Golfe 7'] },
    { name: 'Agoè-Nyivé', communes: ['Agoè 1', 'Agoè 2', 'Agoè 3', 'Agoè 4'] },
    { name: 'Zio', communes: ['Zio 1', 'Zio 2'] },
  ]
};