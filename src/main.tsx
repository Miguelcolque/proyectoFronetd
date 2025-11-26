import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Cabeza from './plantillas/Cabeza';
import Cuerpo from './plantillas/Cuerpo';
import Vacas from './plantillas/Vacas';
import Solicitud from './plantillas/Solicitud';
import Produccion from './plantillas/Produccion';

const App = () => {
  const [currentView, setCurrentView] = useState('inicio');

  // Handle browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (hash) {
        setCurrentView(hash);
      } else {
        setCurrentView('inicio');
      }
    };

    // Set initial view based on URL hash
    handleHashChange();

    window.addEventListener('popstate', handleHashChange);
    return () => window.removeEventListener('popstate', handleHashChange);
  }, []);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'vacas':
        return <Vacas />;
      case 'solicitudes-fabrica':
        return <Solicitud />;
      case 'produccion':
        return <Produccion />;
      case 'inicio':
      default:
        return <Cuerpo />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Cabeza onNavigate={handleNavigate} currentView={currentView} />
      <main style={{ flex: 1, padding: '1rem' }}>
        {renderContent()}
      </main>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
