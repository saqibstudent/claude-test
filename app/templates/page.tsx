'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import TemplateCard from '@/components/TemplateCard';
import { getAllTemplates } from '@/lib/data';

export default function TemplatesPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all');
  const allTemplates = getAllTemplates();

  const filteredTemplates =
    selectedCategory === 'all'
      ? allTemplates
      : allTemplates.filter((template) => template.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">All Templates</h1>
        <p className="mt-2 text-lg text-gray-600">
          Choose from our collection of premium templates
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === 'all'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All Templates
        </button>
        <button
          onClick={() => setSelectedCategory('wordpress')}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === 'wordpress'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          WordPress
        </button>
        <button
          onClick={() => setSelectedCategory('nextjs-headless')}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === 'nextjs-headless'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Next.js Headless
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTemplates.map((template) => (
          <TemplateCard key={template.id} template={template} />
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-lg text-gray-600">No templates found in this category.</p>
        </div>
      )}
    </div>
  );
}
