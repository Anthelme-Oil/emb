import React, { useState } from 'react';
import MobileFrame from './components/MobileFrame';
import WelcomePage from './pages/WelcomePage';
import DashboardPage from './pages/DashboardPage';
import FlowManager from './pages/FlowManager';
import { SERVICES } from './services/mockData';

export default function App() {
  // Navigation globale: 'welcome' | 'dashboard' | 'flow'
  const [currentPage, setCurrentPage] = useState('welcome');
  
  // État temporaire pour passer des données au tunnel
  const [activeService, setActiveService] = useState(null);
  const [reuseData, setReuseData] = useState(null);

  // Démarrer un nouveau service depuis le dashboard
  const handleSelectService = (service) => {
    setActiveService(service);
    setReuseData(null);
    setCurrentPage('flow');
  };

  // Re-préremplir un service depuis l'historique IndexedDB
  const handleReuseAction = (item) => {
    const matchedService = SERVICES.find(s => s.id === item.serviceId) || SERVICES[0];
    setActiveService(matchedService);
    setReuseData(item);
    setCurrentPage('flow');
  };

  return (
    <MobileFrame>
      {currentPage === 'welcome' && (
        <WelcomePage onStart={() => setCurrentPage('dashboard')} />
      )}

      {currentPage === 'dashboard' && (
        <DashboardPage 
          onSelectService={handleSelectService}
          onReuseAction={handleReuseAction}
        />
      )}

      {currentPage === 'flow' && (
        <FlowManager
          initialService={activeService}
          initialData={reuseData}
          onComplete={() => setCurrentPage('dashboard')}
          onCancel={() => setCurrentPage('dashboard')}
        />
      )}
    </MobileFrame>
  );
}