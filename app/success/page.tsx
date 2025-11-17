import Link from 'next/link';
import { CheckCircle, Download, ArrowRight } from 'lucide-react';

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center lg:px-8">
      <div className="flex justify-center">
        <CheckCircle className="h-20 w-20 text-green-500" />
      </div>

      <h1 className="mt-6 text-4xl font-bold text-gray-900">
        Payment Successful!
      </h1>
      <p className="mt-4 text-lg text-gray-600">
        Thank you for your purchase. Your templates are ready to download.
      </p>

      <div className="mt-8 rounded-lg border bg-white p-6">
        <h2 className="text-xl font-bold text-gray-900">What's next?</h2>
        <div className="mt-6 space-y-4 text-left">
          <div className="flex gap-4">
            <Download className="h-6 w-6 flex-shrink-0 text-primary-600" />
            <div>
              <h3 className="font-semibold text-gray-900">Download Your Templates</h3>
              <p className="mt-1 text-sm text-gray-600">
                Check your email for download links to all your purchased templates.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <CheckCircle className="h-6 w-6 flex-shrink-0 text-primary-600" />
            <div>
              <h3 className="font-semibold text-gray-900">Documentation Included</h3>
              <p className="mt-1 text-sm text-gray-600">
                Each template comes with detailed documentation and setup instructions.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <ArrowRight className="h-6 w-6 flex-shrink-0 text-primary-600" />
            <div>
              <h3 className="font-semibold text-gray-900">Get Support</h3>
              <p className="mt-1 text-sm text-gray-600">
                Need help? Our support team is ready to assist you.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Link
          href="/templates"
          className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700"
        >
          Browse More Templates
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
