import type { Template } from '@/types';

// Mock data for templates - In production, this would come from a database
export const templates: Template[] = [
  {
    id: '1',
    name: 'Modern Blog Theme',
    slug: 'modern-blog-theme',
    description: 'Clean and minimal WordPress blog theme perfect for writers and content creators',
    longDescription: 'A beautiful, responsive WordPress blog theme designed for writers, journalists, and content creators. Features a clean, distraction-free reading experience with customizable typography, multiple post formats, and built-in SEO optimization. Includes a powerful theme customizer, widget-ready sidebars, and full WooCommerce compatibility.',
    category: 'wordpress',
    price: 49.00,
    images: [
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800',
    ],
    demoUrl: 'https://demo.modernblog.com',
    downloadUrl: '/downloads/modern-blog-theme.zip',
    features: [
      'Fully responsive design',
      'SEO optimized',
      'Custom post types',
      'Widget-ready areas',
      'WooCommerce compatible',
      'Translation ready',
      'One-click demo import',
      'Lifetime updates',
    ],
    tags: ['blog', 'minimal', 'wordpress', 'responsive'],
    version: '1.2.0',
    author: {
      name: 'NextJS WordPress',
      avatar: 'https://ui-avatars.com/api/?name=NW&background=0ea5e9&color=fff',
    },
    rating: 4.8,
    reviewCount: 124,
    downloads: 1543,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-03-10T14:30:00Z',
  },
  {
    id: '2',
    name: 'E-commerce Store Theme',
    slug: 'ecommerce-store-theme',
    description: 'Full-featured WooCommerce theme for creating professional online stores',
    longDescription: 'A powerful, conversion-optimized WordPress theme built specifically for WooCommerce. Perfect for creating stunning online stores with advanced product filtering, quick view, wishlist functionality, and seamless checkout experience. Includes multiple homepage layouts, product page variations, and full customization options.',
    category: 'wordpress',
    price: 79.00,
    images: [
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    ],
    demoUrl: 'https://demo.ecommercetheme.com',
    downloadUrl: '/downloads/ecommerce-store-theme.zip',
    features: [
      'WooCommerce optimized',
      'Advanced product filters',
      'Quick view functionality',
      'Wishlist integration',
      'Multiple payment gateways',
      'Product comparison',
      'AJAX cart',
      'Mobile-first design',
    ],
    tags: ['ecommerce', 'woocommerce', 'shop', 'store'],
    version: '2.0.1',
    author: {
      name: 'NextJS WordPress',
      avatar: 'https://ui-avatars.com/api/?name=NW&background=0ea5e9&color=fff',
    },
    rating: 4.9,
    reviewCount: 256,
    downloads: 2891,
    createdAt: '2023-11-20T09:00:00Z',
    updatedAt: '2024-03-15T16:45:00Z',
  },
  {
    id: '3',
    name: 'Creative Portfolio Theme',
    slug: 'creative-portfolio-theme',
    description: 'Stunning WordPress portfolio theme for creatives and agencies',
    longDescription: 'Showcase your work in style with this modern, creative portfolio theme. Perfect for photographers, designers, agencies, and creative professionals. Features include a beautiful masonry grid, lightbox galleries, full-screen sliders, and smooth animations. Built with performance in mind.',
    category: 'wordpress',
    price: 59.00,
    images: [
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
      'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=800',
    ],
    demoUrl: 'https://demo.portfolio.com',
    downloadUrl: '/downloads/portfolio-theme.zip',
    features: [
      'Portfolio grid layouts',
      'Lightbox galleries',
      'Full-screen sliders',
      'Smooth animations',
      'Contact form builder',
      'Video backgrounds',
      'Parallax effects',
      'Retina ready',
    ],
    tags: ['portfolio', 'creative', 'gallery', 'photography'],
    version: '1.5.3',
    author: {
      name: 'NextJS WordPress',
      avatar: 'https://ui-avatars.com/api/?name=NW&background=0ea5e9&color=fff',
    },
    rating: 4.7,
    reviewCount: 89,
    downloads: 967,
    createdAt: '2024-02-01T11:00:00Z',
    updatedAt: '2024-03-12T10:20:00Z',
  },
  {
    id: '4',
    name: 'Headless Blog Starter',
    slug: 'headless-blog-starter',
    description: 'Next.js blog with WordPress as headless CMS - blazing fast performance',
    longDescription: 'A modern, lightning-fast blog built with Next.js 14 and WordPress as a headless CMS. Leverages the WordPress REST API for content management while delivering unmatched performance with Next.js features like ISR, image optimization, and edge rendering. Perfect for bloggers who want WordPress ease with React performance.',
    category: 'nextjs-headless',
    price: 99.00,
    images: [
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800',
    ],
    demoUrl: 'https://demo.headlessblog.com',
    downloadUrl: '/downloads/headless-blog-starter.zip',
    features: [
      'Next.js 14 App Router',
      'WordPress REST API integration',
      'Incremental Static Regeneration',
      'Optimized images',
      'SEO built-in',
      'TypeScript',
      'Tailwind CSS',
      'Dark mode support',
    ],
    tags: ['nextjs', 'headless', 'wordpress', 'blog', 'react'],
    version: '3.0.0',
    author: {
      name: 'NextJS WordPress',
      avatar: 'https://ui-avatars.com/api/?name=NW&background=0ea5e9&color=fff',
    },
    rating: 5.0,
    reviewCount: 67,
    downloads: 445,
    createdAt: '2024-02-15T13:00:00Z',
    updatedAt: '2024-03-18T09:15:00Z',
  },
  {
    id: '5',
    name: 'Headless E-commerce',
    slug: 'headless-ecommerce',
    description: 'Next.js storefront with WordPress + WooCommerce backend',
    longDescription: 'Complete headless e-commerce solution combining Next.js performance with WordPress/WooCommerce flexibility. Features a modern React storefront with advanced filtering, real-time inventory, and seamless checkout. Integrates with WooCommerce REST API for product management, orders, and customer data.',
    category: 'nextjs-headless',
    price: 149.00,
    images: [
      'https://images.unsplash.com/photo-1557821552-17105176677c?w=800',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
    ],
    demoUrl: 'https://demo.headlesscommerce.com',
    downloadUrl: '/downloads/headless-ecommerce.zip',
    features: [
      'Next.js 14 storefront',
      'WooCommerce integration',
      'Stripe payments',
      'Product search & filters',
      'Shopping cart',
      'User authentication',
      'Order management',
      'Admin dashboard',
    ],
    tags: ['nextjs', 'headless', 'woocommerce', 'ecommerce', 'stripe'],
    version: '2.5.0',
    author: {
      name: 'NextJS WordPress',
      avatar: 'https://ui-avatars.com/api/?name=NW&background=0ea5e9&color=fff',
    },
    rating: 4.9,
    reviewCount: 43,
    downloads: 312,
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-03-20T15:30:00Z',
  },
  {
    id: '6',
    name: 'Headless Portfolio Pro',
    slug: 'headless-portfolio-pro',
    description: 'Modern portfolio with Next.js frontend and WordPress CMS',
    longDescription: 'Professional portfolio template built with Next.js and WordPress API. Features stunning animations, smooth page transitions, and a powerful WordPress backend for easy content management. Includes project showcase, case studies, blog, and contact functionality. Perfect for agencies and freelancers.',
    category: 'nextjs-headless',
    price: 89.00,
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      'https://images.unsplash.com/photo-1487014679447-9f8336841d58?w=800',
    ],
    demoUrl: 'https://demo.headlessportfolio.com',
    downloadUrl: '/downloads/headless-portfolio-pro.zip',
    features: [
      'Next.js 14 framework',
      'WordPress ACF integration',
      'Framer Motion animations',
      'Project case studies',
      'Blog functionality',
      'Contact forms',
      'Performance optimized',
      'Fully responsive',
    ],
    tags: ['nextjs', 'portfolio', 'headless', 'wordpress', 'creative'],
    version: '1.8.2',
    author: {
      name: 'NextJS WordPress',
      avatar: 'https://ui-avatars.com/api/?name=NW&background=0ea5e9&color=fff',
    },
    rating: 4.8,
    reviewCount: 34,
    downloads: 278,
    createdAt: '2024-02-28T12:00:00Z',
    updatedAt: '2024-03-19T11:00:00Z',
  },
];

export function getAllTemplates(): Template[] {
  return templates;
}

export function getTemplateBySlug(slug: string): Template | undefined {
  return templates.find((template) => template.slug === slug);
}

export function getTemplatesByCategory(category: 'wordpress' | 'nextjs-headless'): Template[] {
  return templates.filter((template) => template.category === category);
}

export function getFeaturedTemplates(limit = 3): Template[] {
  return templates
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
