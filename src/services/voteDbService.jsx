import { dbService } from './dbService';

// Extension de stockage IndexedDB dédiée aux Besoins et Votes SOS / Familial
export const voteDbService = {
  // Enregistrer un besoin SOS ou Familial
  async addNeed(needData) {
    const item = {
      id: `need_${Date.now()}`,
      createdAt: new Date().toISOString(),
      likes: 0,
      status: 'En attente de likes (0/1000)',
      ...needData
    };
    
    // Sauvegarde générique dans IndexedDB
    await dbService.saveAction({
      type: 'user_need_submission',
      category: needData.type, // 'sos' ou 'familial'
      data: item
    });

    return item;
  },

  // Ajouter un Like et mettre à jour IndexedDB
  async incrementLike(needId, currentLikes) {
    const newLikes = currentLikes + 1;
    const status = newLikes >= 1000 ? 'Validé par la communauté' : `En attente de likes (${newLikes}/1000)`;
    
    await dbService.saveAction({
      type: 'need_like_update',
      needId,
      newLikes,
      status
    });

    return { newLikes, status };
  }
};