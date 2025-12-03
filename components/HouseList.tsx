import React from 'react';
import { House } from '../types';
import { Bed, Bath, Maximize, Heart } from 'lucide-react';

interface HouseListProps {
  houses: House[];
  onHouseClick: (house: House) => void;
}

export const HouseList: React.FC<HouseListProps> = ({ houses, onHouseClick }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {houses.map((house) => (
        <div 
          key={house.id} 
          className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer"
          onClick={() => onHouseClick(house)}
        >
          <div className="relative h-64 overflow-hidden">
            <img
              src={house.imageUrl}
              alt={house.title}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wide ${house.type === 'sale' ? 'bg-blue-600' : 'bg-nyumba-600'}`}>
                For {house.type}
              </span>
            </div>
            <button className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-500 transition-colors">
              <Heart className="h-5 w-5" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white font-bold text-2xl">
                ${house.price.toLocaleString()}
                {house.type === 'rent' && <span className="text-sm font-normal text-gray-200">/mo</span>}
              </p>
            </div>
          </div>
          
          <div className="p-5">
            <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-nyumba-600 transition-colors">{house.title}</h3>
            <p className="text-gray-500 text-sm mb-4">{house.location}</p>
            
            <div className="flex items-center justify-between text-gray-500 text-sm border-t border-gray-100 pt-4">
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{house.bedrooms} bds</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{house.bathrooms} ba</span>
              </div>
              <div className="flex items-center gap-1">
                <Maximize className="h-4 w-4" />
                <span>{house.sqft} sqft</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
