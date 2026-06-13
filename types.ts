
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'قهوة مختصة' | 'كريب' | 'حلويات' | 'مشروبات باردة';
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
}

export type Category = 'الكل' | 'قهوة مختصة' | 'كريب' | 'حلويات' | 'مشروبات باردة';
