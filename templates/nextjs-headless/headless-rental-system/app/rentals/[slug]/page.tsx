import { getRentalBySlug, checkAvailability } from '@/lib/wordpress';
import { notFound } from 'next/navigation';
import BookingCalendar from '@/components/BookingCalendar';

export const revalidate = 60;

interface RentalPageProps {
  params: {
    slug: string;
  };
}

export default async function RentalPage({ params }: RentalPageProps) {
  const rental = await getRentalBySlug(params.slug);

  if (!rental) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600">
        <a href="/" className="hover:text-blue-600">Home</a>
        {' > '}
        <a href="/rentals" className="hover:text-blue-600">Rentals</a>
        {' > '}
        <span className="text-gray-900">{rental.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden mb-4">
            {rental.featured_image && (
              <img
                src={rental.featured_image}
                alt={rental.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          {rental.gallery && rental.gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-4">
              {rental.gallery.map((image: string, index: number) => (
                <div key={index} className="relative h-24 bg-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={image}
                    alt={`${rental.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Details & Booking */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{rental.title}</h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              <span className="text-yellow-400">★</span>
              <span className="ml-1 font-semibold">{rental.rating}</span>
              <span className="text-gray-500 ml-1">({rental.reviews} reviews)</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600">{rental.category}</span>
          </div>

          <div className="text-3xl font-bold text-blue-600 mb-6">
            ${rental.price}
            <span className="text-lg text-gray-500 font-normal">/day</span>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">{rental.description}</p>
          </div>

          {/* Specifications */}
          {rental.specifications && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">Specifications</h2>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(rental.specifications).map(([key, value]) => (
                  <div key={key} className="flex items-center">
                    <span className="text-gray-600">{key}:</span>
                    <span className="ml-2 font-semibold">{value as string}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Booking Calendar */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Book This Rental</h2>
            <BookingCalendar rentalId={rental.id} pricePerDay={rental.price} />
          </div>
        </div>
      </div>

      {/* Features */}
      {rental.features && rental.features.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Features & Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {rental.features.map((feature: string, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-green-500">✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="space-y-6">
          {/* Mock reviews - replace with real data */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border rounded-lg p-6">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                <div>
                  <div className="font-semibold">Customer Name</div>
                  <div className="text-sm text-gray-500">2 weeks ago</div>
                </div>
                <div className="ml-auto text-yellow-400">★★★★★</div>
              </div>
              <p className="text-gray-700">
                Great rental experience! Everything was as described and the booking
                process was smooth.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
