import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/lib/store';

export const metadata: Metadata = {
  title: 'Ecommerce Pro - Premium Online Shopping',
  description: 'Shop the latest products with fast shipping and secure checkout.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">
        <CartProvider>
          <header className="bg-white border-b sticky top-0 z-50">
            <div className="bg-gray-900 text-white text-sm py-2">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between">
                <span>Free shipping on orders over $50</span>
                <div className="flex gap-4">
                  <a href="/help">Help</a>
                  <a href="/track-order">Track Order</a>
                  <a href="/account">Account</a>
                </div>
              </div>
            </div>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16 items-center">
                <div className="flex items-center gap-8">
                  <a href="/" className="text-2xl font-bold text-blue-600">
                    StorePro
                  </a>
                  <div className="hidden md:flex gap-6">
                    <a href="/products" className="text-gray-700 hover:text-blue-600">
                      Shop
                    </a>
                    <a href="/categories" className="text-gray-700 hover:text-blue-600">
                      Categories
                    </a>
                    <a href="/deals" className="text-gray-700 hover:text-blue-600">
                      Deals
                    </a>
                    <a href="/new" className="text-gray-700 hover:text-blue-600">
                      New Arrivals
                    </a>
                  </div>
                </div>

                <div className="flex-1 max-w-lg mx-8">
                  <input
                    type="search"
                    placeholder="Search products..."
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <a href="/wishlist" className="relative">
                    <span className="text-2xl">♡</span>
                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      0
                    </span>
                  </a>
                  <a href="/cart" className="relative">
                    <span className="text-2xl">🛒</span>
                    <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      0
                    </span>
                  </a>
                  <a
                    href="/account"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Sign In
                  </a>
                </div>
              </div>
            </nav>
          </header>

          <main className="min-h-screen">{children}</main>

          <footer className="bg-gray-900 text-white mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                <div className="md:col-span-2">
                  <h3 className="text-2xl font-bold mb-4">StorePro</h3>
                  <p className="text-gray-400 mb-4">
                    Your one-stop shop for quality products at great prices.
                  </p>
                  <div className="flex gap-4">
                    <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                    <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                    <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Shop</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="/products">All Products</a></li>
                    <li><a href="/categories">Categories</a></li>
                    <li><a href="/deals">Deals</a></li>
                    <li><a href="/new">New Arrivals</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Support</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="/help">Help Center</a></li>
                    <li><a href="/contact">Contact Us</a></li>
                    <li><a href="/shipping">Shipping Info</a></li>
                    <li><a href="/returns">Returns</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-4">Company</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="/about">About Us</a></li>
                    <li><a href="/careers">Careers</a></li>
                    <li><a href="/vendors">Become a Vendor</a></li>
                    <li><a href="/terms">Terms</a></li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-gray-800 mt-8 pt-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <p className="text-gray-400">
                    &copy; 2024 StorePro. All rights reserved.
                  </p>
                  <div className="flex gap-4 mt-4 md:mt-0">
                    <img src="/payment-visa.svg" alt="Visa" className="h-8" />
                    <img src="/payment-mastercard.svg" alt="Mastercard" className="h-8" />
                    <img src="/payment-amex.svg" alt="Amex" className="h-8" />
                    <img src="/payment-paypal.svg" alt="PayPal" className="h-8" />
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
