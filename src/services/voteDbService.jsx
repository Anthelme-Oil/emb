import { dbService } from './dbService';
import { db } from '../lib/db';

export const voteDbService = {
  // Enregistrer un besoin (SOS ou Familial) dans la table `history`
  async addNeed(needData) {
    const item = {
      title: needData.title,
      serviceId: 'vote',
      subType: needData.type, // 'sos' ou 'familial'
      country: needData.country || 'Local',
      countryCode: needData.countryCode || 'TG',
      continent: needData.continent || 'Afrique',
      region: needData.region || '',
      prefecture: needData.prefecture || '',
      commune: needData.commune || '',
      amount: needData.objective || 0,
      paymentMethod: 'N/A',
      paymentDetails: null,
      serviceDetails: {
        needId: `need_${Date.now()}`,
        name: needData.name || needData.title,
        description: needData.description,
        objective: needData.objective,
        family: needData.family || null,
        handicapCode: needData.handicapCode || null,
        likes: 0,
        status: 'En attente (0/1000)'
      }
    };

    // Utilise votre méthode native dbService.saveAction
    const id = await dbService.saveAction(item);
    return { ...item, id };
  },

  // Récupérer les besoins enregistrés depuis la table `history`
  async getNeedsByCategory(subType, familyName = null) {
    // Lecture directe dans votre table Dexie history
    const all = await db.history.orderBy('id').reverse().toArray();

    return all
      .filter(item => item.serviceId === 'vote' && item.subType === subType)
      .map(item => ({
        id: item.id,
        title: item.title,
        description: item.serviceDetails?.description || '',
        objective: item.amount || item.serviceDetails?.objective || 0,
        name: item.serviceDetails?.name || item.title,
        family: item.serviceDetails?.family || null,
        likes: item.serviceDetails?.likes || 0,
        status: item.serviceDetails?.status || 'En attente',
        date: item.date
      }))
      .filter(need => !familyName || need.family === familyName);
  }
};