import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HouseList } from './components/HouseList';
import { AuthModal } from './components/AuthModal';
import { AIChat } from './components/AIChat';
import { MOCK_HOUSES } from './constants';
import { User, UserRole, House } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [filteredHouses, setFilteredHouses] = useState<House[]>(MOCK_HOUSES);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const handleLogin = (name: string, role: UserRole) => {
    setUser({
      id: Date.now().toString(),
      name,
      email: 'user@example.com',
      role,
    });
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('home');
  };

  const handleSearch = (term: string) => {
    const lower = term.toLowerCase();
    const results = MOCK_HOUSES.filter(h => 
      h.title.toLowerCase().includes(lower) || 
      h.location.toLowerCase().includes(lower) ||
      h.type.includes(lower)
    );
    setFilteredHouses(results);
    setCurrentView('listings');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar
        user={user}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onNavigate={setCurrentView}
        currentView={currentView}
      />

      <main>
        {currentView === 'home' && (
          <>
            <Hero onSearch={handleSearch} onViewHouses={() => setCurrentView('listings')} />
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-gray-900">Featured Properties</h2>
                  <p className="mt-2 text-gray-600">Handpicked selection of the best places to live</p>
                </div>
                <button 
                  onClick={() => setCurrentView('listings')}
                  className="text-nyumba-600 font-medium hover:text-nyumba-800 hidden md:block"
                >
                  View all properties &rarr;
                </button>
              </div>
              <HouseList 
                houses={MOCK_HOUSES.filter(h => h.featured)} 
                onHouseClick={(h) => console.log('Clicked house', h.id)} 
              />
            </section>
            
            <section className="bg-nyumba-900 py-16 text-white">
               <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <h2 className="text-3xl font-serif font-bold mb-4">Are you a Land Owner?</h2>
                  <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                    Join thousands of property owners who trust Nyumba to manage their listings and find reliable tenants.
                  </p>
                  <button 
                    onClick={() => {
                      if (user) {
                        alert("You are already logged in!");
                      } else {
                        setIsAuthOpen(true);
                      }
                    }}
                    className="bg-white text-nyumba-900 px-8 py-3 rounded-md font-bold hover:bg-gray-100 transition-colors"
                  >
                    List Your Property
                  </button>
               </div>
            </section>
          </>
        )}

        {currentView === 'listings' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
             <div className="mb-8">
              <h1 className="text-3xl font-serif font-bold text-gray-900">Available Properties</h1>
              <p className="text-gray-600 mt-2">{filteredHouses.length} homes found</p>
            </div>
            {filteredHouses.length > 0 ? (
               <HouseList 
                houses={filteredHouses} 
                onHouseClick={(h) => console.log('Clicked house', h.id)} 
              />
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No properties found matching your search.</p>
                <button 
                  onClick={() => {
                    setFilteredHouses(MOCK_HOUSES);
                    handleSearch('');
                  }}
                  className="mt-4 text-nyumba-600 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
           
          </div>
        )}

        {currentView === 'about' && (
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-6">About Nyumba</h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Nyumba was born from a simple idea: finding a home should be an exciting journey, not a stressful chore. 
              We connect visionary land owners with people searching for their next chapter.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're looking for a cozy apartment in the city or a sprawling villa in the suburbs, 
              Nyumba brings the market to your fingertips with trust, transparency, and technology.
            </p>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex justify-center md:justify-start">
              <p className="text-center text-base text-gray-400">
                &copy; 2024 Nyumba Real Estate. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />
      
      <AIChat />
    </div>
  );
};

export default App;
