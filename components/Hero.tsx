import React, { useState, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';

interface HeroProps {
  onSearch: (term: string) => void;
  onViewHouses: () => void;
}

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80", // Modern Mansion
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80", // Modern Exterior
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80", // Luxury Interior
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"  // Tropical Home
];

export const Hero: React.FC<HeroProps> = ({ onSearch, onViewHouses }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <div className="relative bg-gray-900 overflow-hidden h-[600px] md:h-[700px]">
      {/* Slideshow Background */}
      {HERO_IMAGES.map((img, index) => (
        <div 
          key={img}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            className="w-full h-full object-cover"
            src={img}
            alt={`Slide ${index + 1}`}
          />
          {/* Dark Overlay gradient per slide to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-black/20" />
        </div>
      ))}
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-48 flex flex-col items-center text-center z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight mb-6 drop-shadow-lg">
          Find Your Place of <span className="text-nyumba-500">Peace</span>
        </h1>
        <p className="mt-2 max-w-2xl text-xl text-gray-200 mb-10 drop-shadow-md">
          Whether you are looking to buy, rent, or lease your property, Nyumba connects you with the best real estate opportunities in the region.
        </p>
        
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-2 mb-8">
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2">
            <div className="flex-grow flex items-center px-4 py-3 bg-gray-50 rounded-md md:bg-transparent">
              <MapPin className="h-5 w-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Location, property type, or keyword..."
                className="w-full bg-transparent border-none focus:ring-0 text-gray-900 placeholder-gray-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-3 bg-nyumba-600 text-white font-semibold rounded-md hover:bg-nyumba-700 transition-colors flex items-center justify-center"
            >
              <Search className="h-5 w-5 mr-2" />
              Search
            </button>
          </form>
        </div>

        <button
          onClick={onViewHouses}
          className="text-white border border-white/30 px-6 py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all font-medium backdrop-blur-sm shadow-lg"
        >
          View All Available Houses
        </button>
      </div>
    </div>
  );
};