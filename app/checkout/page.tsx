'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { CreditCard, Lock } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart, getCartTotal } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');

  const total = getCartTotal();

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // In production, this would call the Stripe API
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          items: cart.items.map((item) => ({
            id: item.template.id,
            name: item.template.name,
            price: item.template.price,
          })),
        }),
      });

      const data = await response.json();

      if (data.success) {
        clearCart();
        router.push('/success');
      } else {
        alert('Checkout failed. Please try again.');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleCheckout} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Payment Method
              </label>
              <div className="mt-2 rounded-lg border border-gray-300 bg-white p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-6 w-6 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Credit / Debit Card (via Stripe)
                  </span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Secure payment processing powered by Stripe
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-primary-50 p-4">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 flex-shrink-0 text-primary-600" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Secure Payment</p>
                  <p className="mt-1 text-xs text-gray-600">
                    Your payment information is encrypted and secure. We never store your card details.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : `Pay ${formatPrice(total)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="rounded-lg border bg-white p-6">
            <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>

            <div className="mt-6 space-y-4">
              {cart.items.map((item) => (
                <div key={item.template.id} className="flex justify-between text-sm">
                  <span className="text-gray-700">{item.template.name}</span>
                  <span className="font-medium text-gray-900">
                    {formatPrice(item.template.price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t pt-4">
              <div className="flex justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2 text-xs text-gray-600">
              <p>✓ Instant download after payment</p>
              <p>✓ Lifetime updates included</p>
              <p>✓ Premium support access</p>
              <p>✓ Commercial license</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
