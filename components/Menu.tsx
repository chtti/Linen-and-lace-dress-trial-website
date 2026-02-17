
import React, { useState } from 'react';
import { DESIGNER_CREDIT, DISCLAIMER_TEXT } from '../constants';

const Menu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative z-50">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-stone-700 hover:bg-stone-100 rounded-md transition-colors"
        aria-label="Toggle menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-72 bg-white shadow-xl border border-stone-200 rounded-lg p-6 animate-in slide-in-from-top-2">
            <h3 className="text-sm font-bold text-stone-900 mb-2 uppercase tracking-wider">Design Credits</h3>
            <p className="text-sm text-stone-600 mb-6">{DESIGNER_CREDIT}</p>
            
            <h3 className="text-sm font-bold text-stone-900 mb-2 uppercase tracking-wider">Disclaimer</h3>
            <p className="text-xs text-stone-500 italic leading-relaxed">
              {DISCLAIMER_TEXT}
            </p>

            <div className="mt-6 pt-4 border-t border-stone-100">
              <p className="text-[10px] text-stone-400">Trial Version 1.0.0 • Private Analytics Active</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Menu;
