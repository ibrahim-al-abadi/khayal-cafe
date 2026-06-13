
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import GeminiChat from './components/GeminiChat';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';
import CartDrawer from './components/CartDrawer';
import { INSTA_FEED, COLORS } from './constants';

const App: React.FC = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen relative selection:bg-[#C05E41] selection:text-white bg-texture">
      <Navbar 
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />
      
      <main>
        <Hero />
        
        {/* Aesthetic Intro Section */}
        <section className="py-24 px-6 bg-[#F5EBE0] text-center overflow-hidden relative border-b border-[#E5D5C6]">
          <div className="bg-straw-pattern absolute inset-0"></div>
          
          <div className="container mx-auto max-w-4xl relative z-10">
            <div className="mb-8 flex justify-center space-x-reverse space-x-4 opacity-50">
               <div className="w-12 h-12 rounded-full border border-[#8B5E3C] p-1">
                  <div className="w-full h-full rounded-full bg-[#C05E41]/20"></div>
               </div>
               <div className="w-16 h-16 rounded-full border border-[#8B5E3C] p-2 -mt-2">
                  <div className="w-full h-full rounded-full bg-[#8B5E3C]/30"></div>
               </div>
               <div className="w-12 h-12 rounded-full border border-[#8B5E3C] p-1">
                  <div className="w-full h-full rounded-full bg-[#D9C5B2]/40"></div>
               </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-amiri font-bold text-[#2D2926] mb-10 leading-snug">
              أهلاً بك في خيال حلب
            </h2>
            <p className="text-[#8B5E3C] text-lg md:text-2xl leading-relaxed font-light mb-12 max-w-2xl mx-auto">
              حيث يلتقي فن الخوص بعبق القهوة في قلب حي الفرقان، صممنا لك مكاناً يليق بذائقتك الرفيعة لتعيش اللحظة بكل حواسك.
            </p>
            <div className="inline-block px-8 py-1 border-t border-b border-[#C05E41] text-[#C05E41] uppercase tracking-[0.3em] font-bold text-xs">
              Exclusive Aleppo Experience
            </div>
          </div>
        </section>

        <Gallery />
        <Menu />

        {/* Instagram Feed Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <span className="text-[#C05E41] font-bold tracking-widest uppercase text-xs">شاركنا لحظاتك</span>
                <h2 className="text-4xl font-amiri font-bold text-[#2D2926] mt-2">عبر عدستكم @khayal.aleppo</h2>
              </div>
              <a 
                href="#" 
                className="bg-[#2D2926] text-white px-8 py-3 rounded-full hover:bg-[#C05E41] transition-all flex items-center gap-3 group"
              >
                <span>تابعونا على انستغرام</span>
                <span className="group-hover:rotate-45 transition-transform">↗</span>
              </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {INSTA_FEED.map((img) => (
                <div key={img.id} className="aspect-square rounded-2xl overflow-hidden group relative cursor-pointer shadow-sm hover:shadow-xl transition-all">
                  <img 
                    src={img.url} 
                    alt={img.caption} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#C05E41]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{img.caption}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Split */}
        <section className="py-24 bg-[#F5EBE0] relative overflow-hidden">
           <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#C05E41]/10 rounded-full blur-3xl"></div>
                 <div className="arch-shape overflow-hidden h-[550px] shadow-2xl relative z-10 border-[12px] border-white">
                    <img 
                      src="https://images.unsplash.com/photo-1541167760496-162955ed8a9f?q=80&w=1000" 
                      alt="Interior Detail" 
                      className="w-full h-full object-cover"
                    />
                 </div>
              </div>
              <div className="space-y-8 relative z-10">
                 <div className="w-20 h-1 bg-[#C05E41]"></div>
                 <h2 className="text-5xl font-amiri font-bold text-[#2D2926]">قصة الفخار والقش</h2>
                 <p className="text-[#8B5E3C] text-xl leading-loose font-light">
                   نحن لا نبيع القهوة فحسب، بل نُحيي تراثنا بلمسة عصرية. كل كوب فخاري تلمسه يداك، وكل ثريا قش تضيء مساءك في حي الفرقان، تم اختيارها لتعكس روح المكان الدافئة.
                 </p>
                 <div className="flex gap-6">
                    <div className="flex-1 border-r border-[#C05E41] pr-6">
                       <h4 className="font-bold text-[#2D2926] mb-2">خامات طبيعية</h4>
                       <p className="text-sm text-[#8B5E3C]">خشب، خوص، فخار، وكتان</p>
                    </div>
                    <div className="flex-1 border-r border-[#C05E41] pr-6">
                       <h4 className="font-bold text-[#2D2926] mb-2">أصالة حديثة</h4>
                       <p className="text-sm text-[#8B5E3C]">تراث يتحدث لغة العصر</p>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        <section className="py-24 bg-[#2D2926] text-white">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <h2 className="text-5xl font-amiri mb-8 leading-tight">ننتظركم في <br/><span className="text-[#C05E41]">خيال الفرقان</span></h2>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                موقعنا في حي الفرقان النابض بالحياة، حلب. وجهتكم المفضلة للحظات السكينة والقهوة المختصة.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#C05E41] transition-all">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <h5 className="font-bold">الموقع</h5>
                    <p className="text-gray-400 text-sm">حلب، حي الفرقان - شارع الأقواس</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#C05E41] transition-all">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <h5 className="font-bold">تواصل معنا</h5>
                    <p className="text-gray-400 text-sm">أهلاً بكم في أي وقت</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[500px] rounded-[3rem] overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000" 
                alt="Aleppo Furqan Vibe" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 border-[20px] border-[#2D2926]/50 rounded-[3rem] pointer-events-none"></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1816] py-16 text-center">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-10 h-px bg-[#C05E41]"></div>
            <span className="text-3xl font-amiri font-bold text-[#F5EBE0] tracking-widest">خـيـال</span>
            <div className="w-10 h-px bg-[#C05E41]"></div>
          </div>
          <p className="text-[#F5EBE0]/30 text-xs mt-4">حلب - الفرقان | تجربة بصرية وذوقية فريدة</p>
          <p className="text-[#F5EBE0]/10 text-[10px] mt-2">© {new Date().getFullYear()} جميع الحقوق محفوظة</p>
        </div>
      </footer>

      <GeminiChat />

      {/* Full Frontend-Only Mock Interactive Modals */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onOpenAuth={() => {
          setIsCartOpen(false);
          setIsAuthOpen(true);
        }}
      />
    </div>
  );
};

export default App;
