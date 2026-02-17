
import React, { useState, useEffect, useRef } from 'react';
import { INITIAL_DRESSES } from './constants';
import { Dress, AnalyticsEvent } from './types';
import { trackEvent } from './services/analytics';
import { generateRandomPrice, getRandomName } from './utils/helpers';
import Menu from './components/Menu';
import DressCard from './components/DressCard';
import DressModal from './components/DressModal';

const App: React.FC = () => {
  const [dresses, setDresses] = useState<Dress[]>(INITIAL_DRESSES);
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    trackEvent(AnalyticsEvent.PAGE_VIEW, { path: '/' });
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newDresses: Dress[] = (Array.from(files) as File[]).map((file, index) => {
      const imageUrl = URL.createObjectURL(file);
      return {
        id: `${Date.now()}-${index}`,
        name: `${getRandomName()} #${dresses.length + index + 1}`,
        price: generateRandomPrice(),
        imageUrl: imageUrl,
        description: `This exquisite ${file.name.split('.')[0] || 'garment'} is a showcase of artisanal craftsmanship, featuring premium materials and a silhouette designed to flatter. Perfect for a variety of elegant settings.`
      };
    });

    setDresses(prev => [...prev, ...newDresses]);
    trackEvent(AnalyticsEvent.ITEM_CLICK, { action: 'upload_images', count: files.length });
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileUpload} 
        multiple 
        accept="image/*" 
        className="hidden" 
      />

      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-stone-100 z-40">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl text-stone-900 font-bold tracking-tight">
              Linen & Lace
            </h1>
            <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-medium">Trial Gallery</span>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={triggerUpload}
              className="bg-stone-900 text-white px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-stone-800 transition-all active:scale-95 shadow-sm"
            >
              Upload
            </button>
            <Menu />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl text-stone-800 mb-4 serif font-bold tracking-tight">
            {dresses.length > 0 ? "The Uploaded Edit" : "Your Trial Gallery"}
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto leading-relaxed text-lg">
            {dresses.length > 0 
              ? "Select a design to view its intricate details and trial pricing." 
              : "Experience your designs in a high-fashion digital showroom. Upload images to begin your trial session."}
          </p>
        </div>

        {/* Gallery Grid */}
        {dresses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {dresses.map((dress) => (
              <DressCard 
                key={dress.id} 
                dress={dress} 
                onSelect={(d) => setSelectedDress(d)}
              />
            ))}
          </div>
        ) : (
          <div 
            onClick={triggerUpload}
            className="border-2 border-dashed border-stone-200 rounded-2xl py-32 flex flex-col items-center justify-center cursor-pointer hover:bg-stone-50 hover:border-stone-300 transition-all group max-w-3xl mx-auto w-full shadow-inner"
          >
            <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-stone-600 font-bold text-xl mb-1">Begin Your Gallery</p>
            <p className="text-stone-400 text-sm">Upload your dress photography to get started</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-stone-50 border-t border-stone-200 py-16 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-stone-900 font-bold serif text-xl mb-4">Linen & Lace</p>
          <p className="text-xs text-stone-400 uppercase tracking-widest max-w-xs mx-auto leading-relaxed">
            A premium trial experience for independent designers and fashion houses.
          </p>
          <div className="mt-8 pt-8 border-t border-stone-200 inline-block w-full max-w-md">
            <p className="text-[10px] text-stone-300 uppercase tracking-tighter">
              Private Analytics Dashboard • Authorized Access Only • {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>

      {/* Detail View Modal */}
      {selectedDress && (
        <DressModal 
          dress={selectedDress} 
          onClose={() => setSelectedDress(null)} 
        />
      )}
    </div>
  );
};

export default App;
