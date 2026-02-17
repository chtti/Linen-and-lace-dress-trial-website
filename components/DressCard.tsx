
import React from 'react';
import { Dress, AnalyticsEvent } from '../types';
import { trackEvent } from '../services/analytics';

interface DressCardProps {
  dress: Dress;
  onSelect: (dress: Dress) => void;
}

const DressCard: React.FC<DressCardProps> = ({ dress, onSelect }) => {
  const handleClick = () => {
    trackEvent(AnalyticsEvent.ITEM_CLICK, { 
      itemId: dress.id, 
      itemName: dress.name,
      price: dress.price 
    });
    onSelect(dress);
  };

  return (
    <div 
      onClick={handleClick}
      className="group flex flex-col bg-white overflow-hidden transition-all duration-300 hover:shadow-xl rounded-sm cursor-pointer border border-stone-50 hover:border-stone-200"
    >
      <div className="relative overflow-hidden aspect-[3/4]">
        <img 
          src={dress.imageUrl} 
          alt={dress.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/5 transition-colors duration-300 flex items-center justify-center">
           <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-stone-900 text-[10px] uppercase tracking-widest px-4 py-2 rounded-full font-bold transition-all transform translate-y-4 group-hover:translate-y-0 shadow-lg">
             View Design
           </span>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base font-medium text-stone-800 leading-tight mb-1 truncate">{dress.name}</h3>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-bold text-stone-900">₹{dress.price.toLocaleString('en-IN')}</span>
          <span className="text-[10px] uppercase tracking-widest text-stone-300 group-hover:text-stone-600 transition-colors font-semibold">
            Details
          </span>
        </div>
      </div>
    </div>
  );
};

export default DressCard;
