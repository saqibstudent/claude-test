import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold text-primary-600">NextJS WordPress</h3>
            <p className="mt-4 text-sm text-gray-600">
              Premium WordPress and Next.js templates for modern websites.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Products</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/templates?category=wordpress" className="text-sm text-gray-600 hover:text-primary-600">
                  WordPress Themes
                </Link>
              </li>
              <li>
                <Link href="/templates?category=nextjs-headless" className="text-sm text-gray-600 hover:text-primary-600">
                  Headless Templates
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/about" className="text-sm text-gray-600 hover:text-primary-600">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-gray-600 hover:text-primary-600">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-gray-600 hover:text-primary-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-gray-600 hover:text-primary-600">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8">
          <p className="text-center text-sm text-gray-600">
            © {new Date().getFullYear()} NextJS WordPress. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
