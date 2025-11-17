'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { cart, removeFromCart, getCartTotal } = useCartStore();

  if (cart.items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="mt-2 text-gray-600">
          Add some templates to your cart to get started
        </p>
        <Link
          href="/templates"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700"
        >
          Browse Templates
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  const total = getCartTotal();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cart.items.map((item) => (
              <div
                key={item.template.id}
                className="flex gap-4 rounded-lg border bg-white p-4"
              >
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.template.images[0]}
                    alt={item.template.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link
                      href={`/templates/${item.template.slug}`}
                      className="text-lg font-semibold text-gray-900 hover:text-primary-600"
                    >
                      {item.template.name}
                    </Link>
                    <p className="mt-1 text-sm text-gray-600">
                      {item.template.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-gray-900">
                      {formatPrice(item.template.price)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.template.id)}
                      className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="rounded-lg border bg-white p-6">
            <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

            <div className="mt-6 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white hover:bg-primary-700"
            >
              Proceed to Checkout
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/templates"
              className="mt-3 block text-center text-sm text-primary-600 hover:text-primary-700"
            >
              Continue Shopping
            </Link>
          </div>

          <div className="mt-6 rounded-lg bg-primary-50 p-4">
            <h3 className="font-semibold text-gray-900">What's included:</h3>
            <ul className="mt-2 space-y-1 text-sm text-gray-700">
              <li>✓ Lifetime updates</li>
              <li>✓ Premium support</li>
              <li>✓ Commercial license</li>
              <li>✓ Instant download</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
