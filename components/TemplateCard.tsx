'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, Download, ShoppingCart } from 'lucide-react';
import type { Template } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/lib/store';

interface TemplateCardProps {
  template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
  const { addToCart, cart } = useCartStore();
  const isInCart = cart.items.some((item) => item.template.id === template.id);

  const handleAddToCart = () => {
    addToCart(template);
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link href={`/templates/${template.slug}`}>
        <div className="relative h-48 w-full overflow-hidden bg-gray-100">
          <Image
            src={template.images[0]}
            alt={template.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute right-2 top-2">
            <span className="rounded-full bg-primary-600 px-2 py-1 text-xs font-semibold text-white">
              {template.category === 'wordpress' ? 'WordPress' : 'Next.js Headless'}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/templates/${template.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600">
            {template.name}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-gray-600">
          {template.description}
        </p>

        <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{template.rating}</span>
            <span>({template.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1">
            <Download className="h-4 w-4" />
            <span>{template.downloads}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            {formatPrice(template.price)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={isInCart}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              isInCart
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            {isInCart ? 'In Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
