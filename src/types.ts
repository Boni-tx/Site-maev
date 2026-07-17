export interface ServiceItem {
  id: string;
  name: string;
  price?: string;
  duration?: string;
  description?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  items: ServiceItem[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'unhas' | 'estetica' | 'spa';
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}
