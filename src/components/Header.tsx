import React from 'react';
import { Menu, X, User, LogOut } from 'lucide-react';

interface HeaderProps {
  isLoggedIn: boolean;
  user: { name: string; email: string } | null;
  onAuthClick: () => void;
  onLogout: () => void;
  onDashboardClick: () => void;
  onHomeClick: () => void;
  currentView: 'home' | 'dashboard';
}

const Header: React.FC<HeaderProps> = ({ isLoggedIn, user, onAuthClick, onLogout, onDashboardClick, onHomeClick, currentView }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <header className="bg-[#1a1a1a] shadow-lg border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Menu */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onDashboardClick}
              className="text-white hover:text-[#FFA500] transition-colors p-2"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex-shrink-0">
              <button 
                onClick={onHomeClick}
                className="text-2xl font-bold text-[#FFA500] hover:text-[#e6940e] transition-colors"
              >
                Polymath Sports
              </button>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {currentView === 'home' ? (
              <>
                <a href="#home" className="text-white hover:text-[#FFA500] transition-colors font-medium">Home</a>
                <a href="#sports" className="text-white hover:text-[#FFA500] transition-colors font-medium">Sports</a>
                <a href="#about" className="text-white hover:text-[#FFA500] transition-colors font-medium">About Us</a>
                <a href="#contact" className="text-white hover:text-[#FFA500] transition-colors font-medium">Contact</a>
              </>
            ) : (
              <button
                onClick={onHomeClick}
                className="text-white hover:text-[#FFA500] transition-colors font-medium"
              >
                Back to Home
              </button>
            )}
          </nav>

                    {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-[#FFA500]" />
                  <span className="text-white font-medium">{user?.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 text-white hover:text-[#FFA500] transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <>
                                  <button
                    onClick={onAuthClick}
                    className="text-white hover:text-[#FFA500] transition-colors font-medium"
                  >
                    Login
                  </button>
                  <button
                    onClick={onAuthClick}
                    className="bg-[#FFA500] text-white px-4 py-2 rounded-lg hover:bg-[#e6940e] transition-colors font-medium"
                  >
                    Sign Up
                  </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white hover:text-[#FFA500] transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-4">
              <button
                onClick={onDashboardClick}
                className="text-white hover:text-[#FFA500] transition-colors font-medium text-left"
              >
                Dashboard
              </button>
              {currentView === 'home' ? (
                <>
                  <a href="#home" className="text-white hover:text-[#FFA500] transition-colors font-medium">Home</a>
                  <a href="#sports" className="text-white hover:text-[#FFA500] transition-colors font-medium">Sports</a>
                  <a href="#about" className="text-white hover:text-[#FFA500] transition-colors font-medium">About Us</a>
                  <a href="#contact" className="text-white hover:text-[#FFA500] transition-colors font-medium">Contact</a>
                </>
              ) : (
                <button
                  onClick={onHomeClick}
                  className="text-white hover:text-[#FFA500] transition-colors font-medium text-left"
                >
                  Back to Home
                </button>
              )}
              
                            {isLoggedIn ? (
                <div className="flex flex-col space-y-2 pt-2 border-t border-gray-700">
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5 text-[#FFA500]" />
                    <span className="text-white font-medium">{user?.name}</span>
                  </div>
                  <button
                    onClick={onLogout}
                    className="flex items-center space-x-2 text-white hover:text-[#FFA500] transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-2 border-t border-gray-700">
                                      <button
                      onClick={onAuthClick}
                      className="text-white hover:text-[#FFA500] transition-colors font-medium text-left"
                    >
                      Login
                    </button>
                    <button
                      onClick={onAuthClick}
                      className="bg-[#FFA500] text-white px-4 py-2 rounded-lg hover:bg-[#e6940e] transition-colors font-medium w-fit"
                    >
                      Sign Up
                    </button>
                  </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;