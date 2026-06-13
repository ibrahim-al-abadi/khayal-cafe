
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category } from '../types';

const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('الكل');
  
  const categories: string[] = ['الكل', 'الأكثر طلباً', 'قهوة مختصة', 'كريب', 'مشروبات باردة'];
  
  const filteredItems = activeCategory === 'الكل' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleAddItem = (item: any) => {
    const event = new CustomEvent('khayal_add_item_to_cart', { detail: item });
    window.dispatchEvent(event);
  };

  return (
    <section id="menu" className="py-24 bg-[#FFF9F2] relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <div className="flex justify-center gap-2 mb-4">
             <div className="w-3 h-3 rounded-full bg-[#C05E41]"></div>
             <div className="w-3 h-3 rounded-full bg-[#8B5E3C] opacity-50"></div>
             <div className="w-3 h-3 rounded-full bg-[#E4D5B7]"></div>
          </div>
          <span className="text-[#C05E41] font-bold tracking-widest uppercase text-sm">قائمة خيال - حلب</span>
          <h2 className="text-4xl md:text-5xl font-amiri font-bold text-[#2D2926] mt-2">منيو يحكي الكثير</h2>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-2xl transition-all font-bold text-sm md:text-base ${
                activeCategory === cat 
                ? 'bg-[#C05E41] text-white shadow-xl transform scale-105' 
                : 'bg-white text-[#8B5E3C] border border-[#F5EBE0] hover:border-[#C05E41]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid - Cards Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-[#F5EBE0] flex flex-col h-full">
              <div className="relative h-72 overflow-hidden bg-gray-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800';
                  }}
                />
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-5 py-2 rounded-2xl font-bold text-[#C05E41] shadow-lg text-lg">
                  {item.price}
                </div>
                {item.category === 'الأكثر طلباً' && (
                  <div className="absolute top-6 right-6 bg-[#C05E41] text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
                    Signature ✨
                  </div>
                )}
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-2 mb-4">
                   <span className="text-[10px] bg-[#F5EBE0] text-[#C05E41] px-3 py-1 rounded-full uppercase font-black tracking-widest">
                     {item.category}
                   </span>
                </div>
                <h3 className="text-2xl font-bold text-[#2D2926] mb-4 group-hover:text-[#C05E41] transition-colors leading-tight">
                  {item.name}
                </h3>
                <p className="text-[#8B5E3C] font-light text-base leading-relaxed mb-8 flex-grow">
                  {item.description}
                </p>
                <button 
                  onClick={() => handleAddItem(item)}
                  className="w-full py-4 rounded-2xl bg-[#F5EBE0] text-[#8B5E3C] font-bold text-sm hover:bg-[#C05E41] hover:text-white transition-all transform hover:-translate-y-1"
                >
                  اطلب الآن
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 p-16 bg-[#2D2926] rounded-[4rem] text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-straw-pattern opacity-10"></div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-amiri font-bold text-[#F5EBE0] mb-6">بوكس خيال.. تفاصيل تحكي أكثر من الكلام</h3>
            <p className="text-[#D9C5B2] mb-10 max-w-2xl mx-auto text-lg">
              البوكس الأكثر طلباً في حلب، يجمع كل ما تحبه في مكان واحد. مثالي للمشاركة واللحظات السعيدة في حي الفرقان.
            </p>
            <button 
              onClick={() => {
                const boxItem = MENU_ITEMS.find(i => i.id === 'box-1');
                if (boxItem) handleAddItem(boxItem);
              }}
              className="bg-[#C05E41] text-white px-14 py-5 rounded-full font-bold hover:bg-white hover:text-[#C05E41] transition-all shadow-xl"
            >
              اطلب بوكس خيال الآن
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
