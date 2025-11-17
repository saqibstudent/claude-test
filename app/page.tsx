import Link from 'next/link';
import { ArrowRight, Zap, Shield, Headphones } from 'lucide-react';
import Hero from '@/components/Hero';
import TemplateCard from '@/components/TemplateCard';
import { getFeaturedTemplates } from '@/lib/data';

export default function Home() {
  const featuredTemplates = getFeaturedTemplates(6);

  return (
    <>
      <Hero />

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose Our Templates?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Professional, modern, and easy to customize templates for your next project
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="rounded-lg border bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <Zap className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Lightning Fast</h3>
              <p className="mt-2 text-sm text-gray-600">
                Optimized for performance with best practices and modern technologies
              </p>
            </div>

            <div className="rounded-lg border bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <Shield className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Secure & Reliable</h3>
              <p className="mt-2 text-sm text-gray-600">
                Built with security in mind, regularly updated and maintained
              </p>
            </div>

            <div className="rounded-lg border bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                <Headphones className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">Premium Support</h3>
              <p className="mt-2 text-sm text-gray-600">
                Get help when you need it with our dedicated support team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Templates */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Featured Templates
              </h2>
              <p className="mt-2 text-lg text-gray-600">
                Our most popular and highly rated templates
              </p>
            </div>
            <Link
              href="/templates"
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            Ready to start your next project?
          </h2>
          <p className="mt-4 text-lg text-primary-100">
            Browse our collection of premium templates and get started today
          </p>
          <Link
            href="/templates"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-primary-600 shadow-lg hover:bg-gray-50"
          >
            Browse All Templates
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
