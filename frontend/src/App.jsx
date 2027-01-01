import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import SellerDashboardPage from './pages/SellerDashboardPage';

function getViewFromHash(hash) {
  if (hash === '#login') {
    return 'login';
  }
  if (hash === '#register') {
    return 'register';
  }
  if (hash === '#dashboard') {
    return 'dashboard';
  }
  return 'landing';
}

function App() {
  const [currentView, setCurrentView] = useState(() =>
    getViewFromHash(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentView(getViewFromHash(window.location.hash));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view, sectionId) => {
    setCurrentView(view);

    if (view === 'login' || view === 'register' || view === 'dashboard') {
      const targetHash = `#${view}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetHash = sectionId ? `#${sectionId}` : '#top';
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId && sectionId !== 'top') {
      requestAnimationFrame(() => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-shell">
      <Navbar currentView={currentView} onNavigate={handleNavigate} />
      {currentView === 'login' && <LoginPage onNavigate={handleNavigate} />}
      {currentView === 'register' && <RegisterPage onNavigate={handleNavigate} />}
      {currentView === 'dashboard' && <SellerDashboardPage />}
      {currentView === 'landing' && <LandingPage onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;
