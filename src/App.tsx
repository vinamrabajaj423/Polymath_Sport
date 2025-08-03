import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AppOverview from './components/AppOverview';
import Features from './components/Features';
import SportsModules from './components/SportsModules';
import EventTracker from './components/EventTracker';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import Footer from './components/Footer';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'login'>('home');

  const handleAuthSuccess = (userData: { name: string; email: string }) => {
    setIsLoggedIn(true);
    setUser(userData);
    setCurrentView('dashboard'); // Redirect to dashboard after login
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView('home'); // Redirect to home after logout
  };

  return (
    <div className="min-h-screen text-gray-800">
      {currentView === 'login' ? (
        <LoginPage 
          onLoginSuccess={handleAuthSuccess}
          onBackToHome={() => setCurrentView('home')}
        />
      ) : (
        <>
          <Header 
            isLoggedIn={isLoggedIn}
            user={user}
            onAuthClick={() => setCurrentView('login')}
            onLogout={handleLogout}
            onDashboardClick={() => setCurrentView('dashboard')}
            onHomeClick={() => setCurrentView('home')}
            currentView={currentView}
          />
          
          <main>
            {currentView === 'home' ? (
              <>
                <Hero />
                <AppOverview />
                <Features />
                <SportsModules />
                {isLoggedIn && <EventTracker />}
              </>
            ) : (
              <Dashboard 
                user={user} 
                isLoggedIn={isLoggedIn} 
                onLogout={handleLogout}
                onHomeClick={() => setCurrentView('home')}
              />
            )}
          </main>
          
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;