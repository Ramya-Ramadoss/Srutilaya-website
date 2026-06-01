import { useState } from 'react';
import heroBg from '../assets/hero_dancer.png';
import SectionDivider from '../components/SectionDivider';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('images');
  // Using the same placeholder image for the grid
  const images = Array(12).fill(heroBg);
  const videos = Array(6).fill(null); // Placeholders for videos

  return (
    <div className="bg-palm min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-5xl text-maroon mb-6">Gallery</h1>
        <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
        <p className="font-sans text-dark text-lg leading-relaxed mb-10">
          Moments of grace, devotion, and performance captured through the years.
        </p>
        
        {/* Tabs */}
        <div className="flex justify-center space-x-6 mb-12 border-b border-gold/30">
          <button 
            className={`pb-4 font-sans uppercase tracking-widest text-sm transition-all duration-300 ${activeTab === 'images' ? 'text-vermilion border-b-2 border-vermilion font-semibold' : 'text-dark hover:text-maroon'}`}
            onClick={() => setActiveTab('images')}
          >
            Images
          </button>
          <button 
            className={`pb-4 font-sans uppercase tracking-widest text-sm transition-all duration-300 ${activeTab === 'videos' ? 'text-vermilion border-b-2 border-vermilion font-semibold' : 'text-dark hover:text-maroon'}`}
            onClick={() => setActiveTab('videos')}
          >
            Videos
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {activeTab === 'images' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, index) => (
              <div key={index} className="relative aspect-square overflow-hidden group border border-gold/20">
                <img 
                  src={img} 
                  alt={`Gallery image ${index + 1}`} 
                  className="object-cover w-full h-full grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-maroon/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-palm font-serif text-lg tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((_, index) => (
              <div key={index} className="relative aspect-video bg-dark/10 border border-gold/30 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full border-2 border-vermilion flex items-center justify-center mb-4">
                  <div className="w-0 h-0 border-t-8 border-b-8 border-l-[14px] border-t-transparent border-b-transparent border-l-vermilion ml-1"></div>
                </div>
                <p className="font-sans text-dark uppercase tracking-widest text-xs">Video Placeholder {index + 1}</p>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-20">
          <SectionDivider />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
