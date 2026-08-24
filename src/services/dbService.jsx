import { db } from '../lib/db';

export const dbService = {
  // Récupérer les 5 actions les plus récentes (ou filtrées)
  async getRecentHistory(searchQuery = '') {
    const all = await db.history.orderBy('id').reverse().toArray();
    if (!searchQuery) return all.slice(0, 5);
    
    const query = searchQuery.toLowerCase();
    return all.filter(item => 
      item.title.toLowerCase().includes(query) || 
      item.country.toLowerCase().includes(query)
    ).slice(0, 5);
  },

  // Ajouter une transaction complétée
  async saveAction(actionData) {
    return await db.history.add({
      ...actionData,
      date: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      })
    });
  }
};