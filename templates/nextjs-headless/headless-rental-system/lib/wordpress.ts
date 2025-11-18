const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL || 'https://your-wordpress-site.com/wp-json/wp/v2';
const WORDPRESS_CUSTOM_API_URL = process.env.WORDPRESS_CUSTOM_API_URL || 'https://your-wordpress-site.com/wp-json/rentals/v1';

export interface Rental {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  featured_image: string;
  gallery?: string[];
  rating: number;
  reviews: number;
  specifications?: Record<string, string | number>;
  features?: string[];
  availability?: boolean;
}

export interface Booking {
  id: string;
  rental_id: string;
  user_id: string;
  start_date: string;
  end_date: string;
  total_price: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
}

export interface AvailabilityResponse {
  available: boolean;
  blocked_dates: string[];
  available_units: number;
}

/**
 * Fetch all rentals from WordPress
 */
export async function getAllRentals(): Promise<Rental[]> {
  try {
    const response = await fetch(`${WORDPRESS_CUSTOM_API_URL}/items`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch rentals');
    }

    return response.json();
  } catch (error) {
    console.error('Error fetching rentals:', error);
    return [];
  }
}

/**
 * Get featured/top-rated rentals
 */
export async function getFeaturedRentals(limit = 6): Promise<Rental[]> {
  try {
    const response = await fetch(
      `${WORDPRESS_CUSTOM_API_URL}/items?featured=true&per_page=${limit}`,
      {
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch featured rentals');
    }

    return response.json();
  } catch (error) {
    console.error('Error fetching featured rentals:', error);
    return [];
  }
}

/**
 * Get a rental by slug
 */
export async function getRentalBySlug(slug: string): Promise<Rental | null> {
  try {
    const response = await fetch(
      `${WORDPRESS_CUSTOM_API_URL}/items?slug=${slug}`,
      {
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch rental');
    }

    const rentals = await response.json();
    return rentals.length > 0 ? rentals[0] : null;
  } catch (error) {
    console.error('Error fetching rental:', error);
    return null;
  }
}

/**
 * Check availability for a rental item
 */
export async function checkAvailability(
  rentalId: string,
  startDate: string,
  endDate: string
): Promise<AvailabilityResponse> {
  try {
    const response = await fetch(
      `${WORDPRESS_CUSTOM_API_URL}/items/${rentalId}/availability?start_date=${startDate}&end_date=${endDate}`,
      {
        cache: 'no-store', // Always fetch fresh availability data
      }
    );

    if (!response.ok) {
      throw new Error('Failed to check availability');
    }

    return response.json();
  } catch (error) {
    console.error('Error checking availability:', error);
    return {
      available: false,
      blocked_dates: [],
      available_units: 0,
    };
  }
}

/**
 * Create a new booking
 */
export async function createBooking(bookingData: {
  rental_id: string;
  start_date: string;
  end_date: string;
  customer_email: string;
  customer_name: string;
  customer_phone: string;
}): Promise<{ success: boolean; booking?: Booking; error?: string }> {
  try {
    const response = await fetch(`${WORDPRESS_CUSTOM_API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });

    if (!response.ok) {
      const error = await response.json();
      return { success: false, error: error.message };
    }

    const booking = await response.json();
    return { success: true, booking };
  } catch (error) {
    console.error('Error creating booking:', error);
    return { success: false, error: 'Failed to create booking' };
  }
}

/**
 * Get bookings for a user
 */
export async function getUserBookings(userId: string): Promise<Booking[]> {
  try {
    const response = await fetch(
      `${WORDPRESS_CUSTOM_API_URL}/bookings?user_id=${userId}`,
      {
        next: { revalidate: 30 },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch bookings');
    }

    return response.json();
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    return [];
  }
}

/**
 * Cancel a booking
 */
export async function cancelBooking(bookingId: string): Promise<boolean> {
  try {
    const response = await fetch(
      `${WORDPRESS_CUSTOM_API_URL}/bookings/${bookingId}/cancel`,
      {
        method: 'PUT',
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Error cancelling booking:', error);
    return false;
  }
}

/**
 * Get rental categories
 */
export async function getCategories(): Promise<string[]> {
  try {
    const response = await fetch(`${WORDPRESS_CUSTOM_API_URL}/categories`, {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }

    return response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

/**
 * Search rentals with filters
 */
export async function searchRentals(params: {
  query?: string;
  category?: string;
  min_price?: number;
  max_price?: number;
  start_date?: string;
  end_date?: string;
}): Promise<Rental[]> {
  try {
    const queryString = new URLSearchParams(
      Object.entries(params).reduce((acc, [key, value]) => {
        if (value !== undefined) {
          acc[key] = String(value);
        }
        return acc;
      }, {} as Record<string, string>)
    ).toString();

    const response = await fetch(
      `${WORDPRESS_CUSTOM_API_URL}/items/search?${queryString}`,
      {
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to search rentals');
    }

    return response.json();
  } catch (error) {
    console.error('Error searching rentals:', error);
    return [];
  }
}
