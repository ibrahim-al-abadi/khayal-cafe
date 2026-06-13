
import React, { useState, useEffect } from 'react';
import { ArchIcon } from '../constants';
import { getStoredUser, MockUser } from '../mockData';

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenBooking: () => void;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onOpenBooking, onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState<MockUser | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [isCartPulsing, setIsCartPulsing] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Auth & Cart update listeners
    const updateNavbarState = () => {
      setUser(getStoredUser());
      
      const rawCart = localStorage.getItem('khayal_cart');
      if (rawCart) {
        try {
          const items = JSON.parse(rawCart);
          const totalQty = items.reduce((acc: number, i: any) => acc + i.quantity, 0);
          setCartCount(totalQty);
        } catch {
          setCartCount(0);
        }
      } else {
        setCartCount(0);
      }
    };

    updateNavbarState();

    const handleCartPulse = () => {
      updateNavbarState();
      setIsCartPulsing(true);
      setTimeout(() => setIsCartPulsing(false), 800);
    };

    window.addEventListener('khayal_auth_changed', updateNavbarState);
    window.addEventListener('khayal_cart_pulsate', handleCartPulse);
    window.addEventListener('khayal_orders_changed', updateNavbarState);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('khayal_auth_changed', updateNavbarState);
      window.removeEventListener('khayal_cart_pulsate', handleCartPulse);
      window.removeEventListener('khayal_orders_changed', updateNavbarState);
    };
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#F5EBE0]/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Right Brand Name (Arabic RTL) */}
        <div className="flex items-center space-x-reverse space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <ArchIcon className="w-8 h-8 text-[#C05E41]" />
          <span className="text-2xl font-amiri font-bold text-[#2D2926] tracking-widest">خـيـال</span>
        </div>
        
        {/* Left Actions / Links (Arabic RTL) */}
        <div className="hidden md:flex items-center space-x-reverse space-x-6">
          <a href="#hero" className="text-[#2D2926] hover:text-[#C05E41] transition-colors font-medium text-sm">الرئيسية</a>
          <a href="#gallery" className="text-[#2D2926] hover:text-[#C05E41] transition-colors font-medium text-sm">الأجواء</a>
          <a href="#menu" className="text-[#2D2926] hover:text-[#C05E41] transition-colors font-medium text-sm">القائمة</a>
          
          {/* Booking Button */}
          <button 
            onClick={onOpenBooking}
            className="bg-[#C05E41] text-white px-5 py-2 rounded-full hover:bg-[#8B5E3C] transition-all transform hover:scale-105 font-bold text-xs"
          >
            احجز طاولتك
          </button>

          {/* Cart triggers */}
          <button 
            onClick={onOpenCart}
            className={`relative p-2 rounded-full bg-white border border-[#E5D5C6] text-[#2D2926] hover:border-[#C05E41] transition-all flex items-center justify-center gap-1.5 px-3 py-1.5 ${isCartPulsing ? 'animate-bounce scale-110 border-[#C05E41] bg-[#C05E41]/10' : ''}`}
          >
            <span className="text-sm">🛍️</span>
            {cartCount > 0 && (
              <span className="bg-[#C05E41] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
            <span className="text-xs font-semibold text-gray-700 hidden sm:inline">السلة</span>
          </button>

          {/* Auth Display / Actions */}
          {user ? (
            <button 
              onClick={onOpenAuth}
              className="bg-white/80 border border-[#C05E41]/30 hover:border-[#C05E41] text-xs px-4 py-1.5 rounded-full flex items-center gap-2 transition-all group"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-gray-700 font-bold">أهلاً، {user.name}</span>
            </button>
          ) : (
            <button 
              onClick={onOpenAuth}
              className="text-[#8B5E3C] hover:text-[#C05E41] font-bold text-xs flex items-center gap-1"
            >
              <span>👤</span>
              <span>تسجيل دخول</span>
            </button>
          )}
        </div>

        {/* Mobile/Tablet Controls */}
        <div className="md:hidden flex items-center gap-3">
          <button 
            onClick={onOpenCart}
            className="relative p-2 rounded-full bg-white border border-[#E5D5C6] text-[#2D2926] flex items-center justify-center"
          >
            <span className="text-sm">🛍️</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C05E41] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={onOpenAuth}
            className="p-2 rounded-full bg-white border border-[#E5D5C6] text-[#2D2926] flex items-center justify-center text-sm"
          >
            👤
          </button>

          <button 
            onClick={onOpenBooking}
            className="bg-[#C05E41] text-white text-[10px] font-bold px-3 py-1.5 rounded-full"
          >
            احجز
          </button>
        </div>
        
      </div>
    </nav>
  );
};

export default Navbar;
