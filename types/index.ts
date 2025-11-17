export interface Template {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  category: 'wordpress' | 'nextjs-headless';
  price: number;
  images: string[];
  demoUrl?: string;
  downloadUrl: string;
  features: string[];
  tags: string[];
  version: string;
  author: {
    name: string;
    avatar?: string;
  };
  rating: number;
  reviewCount: number;
  downloads: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  template: Template;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
  purchasedTemplates: string[];
}

export interface Order {
  id: string;
  userId: string;
  items: {
    templateId: string;
    templateName: string;
    price: number;
  }[];
  total: number;
  status: 'pending' | 'completed' | 'failed';
  paymentIntentId?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  templateId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}
