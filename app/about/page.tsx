import { Zap, Heart, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-gray-900">About NextJS WordPress</h1>
        <p className="mt-4 text-lg text-gray-600">
          We create premium WordPress and Next.js templates for developers and businesses
          who want to build modern, fast, and beautiful websites.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className="rounded-lg border bg-white p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
            <Zap className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-gray-900">Modern & Fast</h3>
          <p className="mt-2 text-gray-600">
            Built with the latest technologies and optimized for performance
          </p>
        </div>

        <div className="rounded-lg border bg-white p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
            <Heart className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-gray-900">Crafted with Care</h3>
          <p className="mt-2 text-gray-600">
            Every template is carefully designed and thoroughly tested
          </p>
        </div>

        <div className="rounded-lg border bg-white p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100">
            <Users className="h-8 w-8 text-primary-600" />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-gray-900">Customer First</h3>
          <p className="mt-2 text-gray-600">
            Dedicated support and regular updates for all our customers
          </p>
        </div>
      </div>

      <div className="mt-16 rounded-lg bg-primary-600 p-12 text-center text-white">
        <h2 className="text-3xl font-bold">Our Mission</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-100">
          To empower developers and businesses with high-quality, modern templates that combine
          the flexibility of WordPress with the performance of Next.js. We believe in creating
          tools that make web development faster, easier, and more enjoyable.
        </p>
      </div>
    </div>
  );
}
