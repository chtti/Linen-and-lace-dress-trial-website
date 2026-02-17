
import React from 'react';
import { Dress } from '../types';

interface DressModalProps {
  dress: Dress;
  onClose: () => void;
}

const DressModal: React.FC<DressModalProps> = ({ dress, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-md animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-xl shadow-2xl flex flex-col md:flex-row animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full text-stone-900 shadow-md transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Section */}
        <div className="md:w-3/5 bg-stone-50 h-[40vh] md:h-full overflow-hidden">
          <img 
            src={dress.imageUrl} 
            alt={dress.name} 
            className="w-full h-full object-contain md:object-cover"
          />
        </div>

        {/* Info Section */}
        <div className="md:w-2/5 p-8 md:p-12 overflow-y-auto flex flex-col bg-white">
          <div className="mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold mb-2 block">Premium Collection</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 serif mb-4 leading-tight">{dress.name}</h2>
            <p className="text-2xl font-light text-stone-700">₹{dress.price.toLocaleString('en-IN')}</p>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-2">Description</h3>
              <p className="text-stone-600 leading-relaxed text-sm">
                {dress.description}
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-2">Details</h3>
              <ul className="text-sm text-stone-600 space-y-2 italic">
                <li>• Pure Organic Fibers</li>
                <li>• Handcrafted Finish</li>
                <li>• Sustainably Produced</li>
              </ul>
            </div>
          </div>

          <div className="mt-auto pt-10">
            <button 
              className="w-full bg-stone-900 text-white py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-stone-800 transition-all active:scale-[0.98] shadow-lg"
              onClick={() => alert('This is a trial website. Purchase is not available.')}
            >
              Check Availability
            </button>
            <p className="text-center text-[10px] text-stone-400 mt-4 uppercase tracking-tighter">
              Trial Preview Only • Design Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DressModal;
