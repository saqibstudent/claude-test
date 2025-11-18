'use client';

import { useState } from 'react';
import { format, addDays, differenceInDays } from 'date-fns';

interface BookingCalendarProps {
  rentalId: string;
  pricePerDay: number;
}

export default function BookingCalendar({ rentalId, pricePerDay }: BookingCalendarProps) {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [isChecking, setIsChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;

    const days = differenceInDays(new Date(endDate), new Date(startDate));
    return days * pricePerDay;
  };

  const handleCheckAvailability = async () => {
    if (!startDate || !endDate) {
      alert('Please select both start and end dates');
      return;
    }

    setIsChecking(true);

    try {
      const response = await fetch(
        `/api/availability?rental_id=${rentalId}&start_date=${startDate}&end_date=${endDate}`
      );
      const data = await response.json();
      setIsAvailable(data.available);
    } catch (error) {
      console.error('Error checking availability:', error);
      alert('Failed to check availability. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  const handleBookNow = async () => {
    if (!isAvailable) {
      alert('Please check availability first');
      return;
    }

    // Redirect to checkout with booking details
    const params = new URLSearchParams({
      rental_id: rentalId,
      start_date: startDate,
      end_date: endDate,
      total: String(calculateTotal()),
    });

    window.location.href = `/checkout?${params.toString()}`;
  };

  const today = format(new Date(), 'yyyy-MM-dd');
  const minEndDate = startDate ? format(addDays(new Date(startDate), 1), 'yyyy-MM-dd') : today;

  return (
    <div className="space-y-4">
      {/* Date Selection */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setIsAvailable(null);
            }}
            min={today}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            End Date
          </label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setIsAvailable(null);
            }}
            min={minEndDate}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Price Calculation */}
      {startDate && endDate && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">
              ${pricePerDay} × {differenceInDays(new Date(endDate), new Date(startDate))} days
            </span>
            <span className="font-semibold">${calculateTotal()}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Service fee</span>
            <span className="font-semibold">${(calculateTotal() * 0.1).toFixed(2)}</span>
          </div>
          <div className="border-t mt-3 pt-3 flex justify-between items-center">
            <span className="font-bold">Total</span>
            <span className="text-2xl font-bold text-blue-600">
              ${(calculateTotal() * 1.1).toFixed(2)}
            </span>
          </div>
        </div>
      )}

      {/* Availability Status */}
      {isAvailable !== null && (
        <div
          className={`p-4 rounded-lg ${
            isAvailable
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {isAvailable
            ? '✓ Available for your selected dates!'
            : '✗ Not available for selected dates. Please choose different dates.'}
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleCheckAvailability}
          disabled={isChecking || !startDate || !endDate}
          className="w-full bg-gray-100 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isChecking ? 'Checking...' : 'Check Availability'}
        </button>

        {isAvailable && (
          <button
            onClick={handleBookNow}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Book Now
          </button>
        )}
      </div>

      {/* Booking Info */}
      <div className="text-sm text-gray-600 space-y-1">
        <p>✓ Free cancellation up to 24 hours before rental</p>
        <p>✓ Instant booking confirmation</p>
        <p>✓ Secure payment processing</p>
      </div>
    </div>
  );
}
