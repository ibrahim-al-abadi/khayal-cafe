
import React from 'react';
import { GALLERY_ITEMS } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-[#F5EBE0] relative overflow-hidden">
      <div className="texture-overlay absolute inset-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#C05E41] font-bold tracking-widest uppercase text-sm">أجواء خيال</span>
          <h2 className="text-4xl md:text-5xl font-amiri font-bold text-[#2D2926] mt-2">زوايا تروي حكاية</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <div 
              key={item.id} 
              className={`group relative overflow-hidden transition-all duration-700 ${index % 2 === 0 ? 'mt-0' : 'mt-0 md:mt-12'}`}
            >
              <div className="arch-shape overflow-hidden h-[400px] shadow-2xl">
                <img 
                  src={item.url} 
                  alt={item.caption} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#C05E41]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8">
                  <span className="text-white font-medium text-lg tracking-wider border-b border-white/50 pb-1">
                    {item.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
