'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Download, ExternalLink, ShoppingCart, Check } from 'lucide-react';
import { getTemplateBySlug } from '@/lib/data';
import { formatPrice, formatDate } from '@/lib/utils';
import { useCartStore } from '@/lib/store';

export default function TemplateDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const template = getTemplateBySlug(slug);
  const { addToCart, cart } = useCartStore();

  if (!template) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Template not found</h1>
          <p className="mt-2 text-gray-600">The template you're looking for doesn't exist.</p>
          <Link
            href="/templates"
            className="mt-4 inline-block text-primary-600 hover:text-primary-700"
          >
            Browse all templates
          </Link>
        </div>
      </div>
    );
  }

  const isInCart = cart.items.some((item) => item.template.id === template.id);

  const handleAddToCart = () => {
    addToCart(template);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative h-[400px] w-full overflow-hidden rounded-lg border">
            <Image
              src={template.images[0]}
              alt={template.name}
              fill
              className="object-cover"
            />
          </div>
          {template.images.length > 1 && (
            <div className="grid grid-cols-2 gap-4">
              {template.images.slice(1).map((image, index) => (
                <div key={index} className="relative h-[150px] overflow-hidden rounded-lg border">
                  <Image src={image} alt={`${template.name} ${index + 2}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="mb-4">
            <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-700">
              {template.category === 'wordpress' ? 'WordPress' : 'Next.js Headless'}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900">{template.name}</h1>
          <p className="mt-2 text-lg text-gray-600">{template.description}</p>

          <div className="mt-4 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="text-lg font-semibold">{template.rating}</span>
              <span className="text-gray-600">({template.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-gray-600" />
              <span className="text-gray-600">{template.downloads} downloads</span>
            </div>
          </div>

          <div className="mt-6 border-t border-b py-6">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-gray-900">
                {formatPrice(template.price)}
              </span>
              <span className="text-gray-600">one-time payment</span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <button
              onClick={handleAddToCart}
              disabled={isInCart}
              className={`flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-lg font-semibold transition-colors ${
                isInCart
                  ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              {isInCart ? (
                <>
                  <Check className="h-5 w-5" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </>
              )}
            </button>

            {isInCart && (
              <Link
                href="/cart"
                className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-primary-600 bg-white px-6 py-3 text-lg font-semibold text-primary-600 transition-colors hover:bg-primary-50"
              >
                Go to Cart
              </Link>
            )}

            {template.demoUrl && (
              <a
                href={template.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-lg font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                <ExternalLink className="h-5 w-5" />
                View Demo
              </a>
            )}
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900">Features</h3>
            <ul className="mt-4 space-y-2">
              {template.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Check className="h-5 w-5 flex-shrink-0 text-green-600" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900">Details</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Version:</span>
                <span className="font-medium text-gray-900">{template.version}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last updated:</span>
                <span className="font-medium text-gray-900">{formatDate(template.updatedAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span className="font-medium text-gray-900">{formatDate(template.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900">Description</h2>
        <p className="mt-4 text-gray-700 leading-relaxed">{template.longDescription}</p>
      </div>

      {/* Tags */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900">Tags</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {template.tags.map((tag, index) => (
            <span
              key={index}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
