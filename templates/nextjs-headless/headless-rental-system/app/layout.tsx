import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rental System - Book Equipment, Properties & More',
  description: 'Find and book rentals with ease. Browse our collection of rental items.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <a href="/" className="text-2xl font-bold text-blue-600">
                  RentalHub
                </a>
              </div>
              <div className="flex items-center gap-6">
                <a href="/rentals" className="text-gray-700 hover:text-blue-600">
                  Browse Rentals
                </a>
                <a href="/dashboard" className="text-gray-700 hover:text-blue-600">
                  Dashboard
                </a>
                <a
                  href="/auth/signin"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Sign In
                </a>
              </div>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-gray-900 text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-4">RentalHub</h3>
                <p className="text-gray-400">
                  Your trusted platform for renting equipment, properties, and more.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/rentals">Browse Rentals</a></li>
                  <li><a href="/categories">Categories</a></li>
                  <li><a href="/how-it-works">How It Works</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="/help">Help Center</a></li>
                  <li><a href="/contact">Contact Us</a></li>
                  <li><a href="/terms">Terms & Conditions</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Newsletter</h4>
                <p className="text-gray-400 mb-4">
                  Get the latest rental deals and updates.
                </p>
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 rounded-lg w-full text-gray-900"
                />
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 RentalHub. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
