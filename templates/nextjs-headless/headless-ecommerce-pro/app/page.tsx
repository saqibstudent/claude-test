import { getFeaturedProducts, getProductsByCategory } from '@/lib/woocommerce';
import Link from 'next/link';

export const revalidate = 60;

export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts(8);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Summer Sale
                <br />
                <span className="text-yellow-300">Up to 50% Off</span>
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Shop the hottest deals of the season. Limited time offer!
              </p>
              <div className="flex gap-4">
                <Link
                  href="/deals"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50"
                >
                  Shop Now
                </Link>
                <Link
                  href="/products"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10"
                >
                  View All
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative h-96 bg-white/10 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[
            { name: 'Electronics', icon: '💻', slug: 'electronics' },
            { name: 'Fashion', icon: '👕', slug: 'fashion' },
            { name: 'Home', icon: '🏠', slug: 'home' },
            { name: 'Sports', icon: '⚽', slug: 'sports' },
            { name: 'Books', icon: '📚', slug: 'books' },
            { name: 'Toys', icon: '🎮', slug: 'toys' },
          ].map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors"
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className="font-semibold">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Deals */}
      <section className="bg-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-red-600">⚡ Flash Deals</h2>
              <p className="text-gray-600">Ends in 23:45:12</p>
            </div>
            <Link href="/deals" className="text-blue-600 font-semibold hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gray-200"></div>
                  <span className="absolute top-2 right-2 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -35%
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2">Product Name</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-blue-600">$64.99</span>
                    <span className="text-gray-400 line-through">$99.99</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="bg-white border rounded-lg overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="relative h-64 bg-gray-200 overflow-hidden">
                {product.images?.[0] && (
                  <img
                    src={product.images[0].src}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                )}
                {product.on_sale && (
                  <span className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
                    Sale
                  </span>
                )}
                <button className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-gray-100">
                  ♡
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm text-gray-600">
                    {product.average_rating} ({product.rating_count})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-blue-600">
                    ${product.price}
                  </span>
                  {product.regular_price !== product.price && (
                    <span className="text-gray-400 line-through text-sm">
                      ${product.regular_price}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                icon: '🚚',
                title: 'Free Shipping',
                description: 'On orders over $50',
              },
              {
                icon: '🔒',
                title: 'Secure Payment',
                description: '100% protected',
              },
              {
                icon: '↩️',
                title: 'Easy Returns',
                description: '30-day return policy',
              },
              {
                icon: '💬',
                title: '24/7 Support',
                description: 'Dedicated support',
              },
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-blue-100 mb-8">
            Get exclusive deals, new arrivals, and insider-only discounts!
          </p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
