import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AppOverview from './components/AppOverview';
import Features from './components/Features';
import SportsModules from './components/SportsModules';
import EventTracker from './components/EventTracker';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleAuthSuccess = (userData: { name: string; email: string }) => {
    setIsLoggedIn(true);
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <Header 
        isLoggedIn={isLoggedIn}
        user={user}
        onAuthClick={(mode) => {
          setAuthMode(mode);
          setShowAuthModal(true);
        }}
        onLogout={handleLogout}
      />
      
      <main>
        <Hero />
        <AppOverview />
        <Features />
        <SportsModules />
        {isLoggedIn && <EventTracker />}
      </main>
      
      <Footer />
      
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          onToggleMode={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
        />
      )}
    </div>
  );
}

export default App;