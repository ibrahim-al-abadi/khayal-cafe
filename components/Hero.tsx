
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2000" 
          alt="Coffee Aesthetic" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926] via-[#2D2926]/40 to-transparent"></div>
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl animate-fade-in flex flex-col items-center">
        <div className="w-20 h-20 mb-8 flex items-center justify-center">
           <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-[#C05E41]" xmlns="http://www.w3.org/2000/svg">
              <path d="M50 0L55 45L100 50L55 55L50 100L45 55L0 50L45 45L50 0Z" fill="currentColor"/>
           </svg>
        </div>
        
        <h2 className="text-[#F5EBE0] text-sm md:text-base font-bold tracking-[0.5em] mb-6 opacity-90 uppercase">
          خيال - حلب الفرقان
        </h2>
        
        <h1 className="text-white text-6xl md:text-9xl font-amiri font-bold mb-10 leading-tight">
          خـيـال
        </h1>
        
        <p className="text-[#F5EBE0] text-lg md:text-2xl font-light mb-12 max-w-2xl mx-auto leading-relaxed italic">
          "نؤمن أن الجمال يكمن في البساطة، والقهوة في الأصالة، والسكينة في الفرقان."
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center w-full sm:w-auto">
          <a href="#menu" className="bg-[#C05E41] text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-[#C05E41] transition-all shadow-2xl transform hover:-translate-y-1">
            استكشف القائمة
          </a>
          <a href="#gallery" className="bg-white/5 backdrop-blur-xl border border-white/20 text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
            جولة بصرية
          </a>
        </div>
      </div>
      
      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-4">
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#C05E41] to-transparent animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;
