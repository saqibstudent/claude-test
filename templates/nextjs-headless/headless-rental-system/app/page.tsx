import { getAllRentals, getFeaturedRentals } from '@/lib/wordpress';
import Link from 'next/link';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function HomePage() {
  const featuredRentals = await getFeaturedRentals();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Rent What You Need, When You Need It
          </h1>
          <p className="text-xl mb-8 text-blue-100">
            From equipment to properties, find the perfect rental in seconds
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/rentals"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50"
            >
              Browse Rentals
            </Link>
            <Link
              href="/how-it-works"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700"
            >
              How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="px-4 py-3 border rounded-lg"
            />
            <select className="px-4 py-3 border rounded-lg">
              <option>All Categories</option>
              <option>Cars</option>
              <option>Equipment</option>
              <option>Properties</option>
              <option>Other</option>
            </select>
            <input
              type="date"
              placeholder="Start Date"
              className="px-4 py-3 border rounded-lg"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-semibold">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Featured Rentals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8">Featured Rentals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredRentals.map((rental) => (
            <Link
              key={rental.id}
              href={`/rentals/${rental.slug}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="relative h-64 bg-gray-200">
                {rental.featured_image && (
                  <img
                    src={rental.featured_image}
                    alt={rental.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{rental.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {rental.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-blue-600">
                    ${rental.price}
                    <span className="text-sm text-gray-500">/day</span>
                  </span>
                  <span className="text-sm text-gray-500">
                    ⭐ {rental.rating} ({rental.reviews} reviews)
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Cars', icon: '🚗', count: 245 },
              { name: 'Equipment', icon: '🔧', count: 189 },
              { name: 'Properties', icon: '🏠', count: 156 },
              { name: 'Boats', icon: '⛵', count: 78 },
            ].map((category) => (
              <Link
                key={category.name}
                href={`/rentals?category=${category.name.toLowerCase()}`}
                className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-lg">{category.name}</h3>
                <p className="text-gray-500 text-sm">{category.count} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: 1,
              title: 'Search & Browse',
              description: 'Find the perfect rental from our extensive catalog',
            },
            {
              step: 2,
              title: 'Book & Pay',
              description: 'Select your dates and complete secure payment',
            },
            {
              step: 3,
              title: 'Enjoy',
              description: 'Pick up your rental and enjoy your experience',
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
