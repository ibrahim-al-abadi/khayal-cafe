
import React from 'react';

export const COLORS = {
  terracotta: '#C05E41',
  beige: '#F5EBE0',
  wood: '#8B5E3C',
  dark: '#2D2926',
  cream: '#FFF9F2',
  straw: '#E4D5B7',
  sand: '#D9C5B2',
};

export const ArchIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 120" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M0 120V50C0 22.3858 22.3858 0 50 0C77.6142 0 100 22.3858 100 50V120H0Z" />
  </svg>
);

export const MENU_ITEMS: any[] = [
  { 
    id: 'box-1', 
    name: 'بوكس خيال (Khayal Box)', 
    description: 'تجربة مشاركة استثنائية تضم الكريب، الوافل، البانكيك مع تشكيلة من الفواكه الطازجة و4 أنواع من الصوصات الفاخرة', 
    price: '185,000 ل.س', 
    category: 'الأكثر طلباً',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'crepe-1', 
    name: 'فوتوشيني كريب', 
    description: 'شرائط الكريب الرقيقة المغطاة بصوص الشوكولاتة المزدوج والبيستاشيو المقرمش', 
    price: '75,000 ل.س', 
    category: 'كريب',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'orange-1', 
    name: 'برتقال فريش', 
    description: 'عصير برتقال طبيعي 100% يقدم في كوب مميز مع شريحة برتقال مجففة', 
    price: '35,000 ل.س', 
    category: 'مشروبات باردة',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab302624554?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'coffee-1', 
    name: 'كابتشينو خيال', 
    description: 'قهوة غنية برغوة كريمية تقدم في أكوابنا الفخارية المميزة مع قطع براونيز جانبية', 
    price: '40,000 ل.س', 
    category: 'قهوة مختصة',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'white-1', 
    name: 'وايت شوكلت', 
    description: 'مشروب الشوكولاتة البيضاء الساخن، غني وقوام مثالي، يقدم مع مكعبات الشوكولاتة', 
    price: '42,000 ل.س', 
    category: 'مشروبات باردة',
    image: 'https://images.unsplash.com/photo-1544787210-2213d2426511?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'latte-1', 
    name: 'لاتيه خيال', 
    description: 'طبقات متناغمة من الحليب والقهوة المختصة، لمسة فنية في كل كوب', 
    price: '38,000 ل.س', 
    category: 'قهوة مختصة',
    image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?auto=format&fit=crop&q=80&w=800'
  },
];

export const INSTA_FEED = [
  { id: 'i1', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600', caption: 'قهوة الصباح' },
  { id: 'i2', url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600', caption: 'تفاصيل الحلى' },
  { id: 'i3', url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600', caption: 'انتعاش' },
  { id: 'i4', url: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=600', caption: 'ركن خيال' },
  { id: 'i5', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600', caption: 'فن السكب' },
  { id: 'i6', url: 'https://images.unsplash.com/photo-1544145945-f904253d0c71?auto=format&fit=crop&q=80&w=600', caption: 'كابتشينو فخار' },
];

export const GALLERY_ITEMS = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=1000', caption: 'أجواء خيال الدافئة' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000', caption: 'ركن الفخار' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000', caption: 'أطباق الخوص' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1000', caption: 'هدوء الخيال' },
];
