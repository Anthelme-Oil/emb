import Dexie from 'dexie';

export const db = new Dexie('EMBDatabase');

db.version(2).stores({
  history: '++id, title, serviceId, subType, country, countryCode, continent, region, prefecture, commune, amount, paymentMethod, paymentDetails, serviceDetails, date'
});