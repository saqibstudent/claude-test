# Headless Rental System

A complete rental management platform built with Next.js 14 and WordPress as a headless CMS. Perfect for equipment rentals, property rentals, car rentals, or any booking-based business.

## Features

- ⚡ Next.js 14 with App Router
- 🎨 Tailwind CSS for styling
- 📅 Real-time availability calendar
- 💳 Stripe payment integration
- 📝 WordPress as headless CMS via REST API
- 🔐 User authentication & customer dashboard
- 📧 Automated email notifications
- 🔍 Advanced search & filtering
- 📊 Admin analytics dashboard
- 🌍 Multi-currency support
- ⭐ Rating & review system
- 📱 Fully responsive design
- ⚙️ TypeScript for type safety
- 🚀 Inventory management

## Prerequisites

- Node.js 18+ installed
- A WordPress site with REST API enabled
- Stripe account for payments
- Basic knowledge of Next.js and React

## Installation

1. **Extract the template files**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your credentials:
   ```
   WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json/wp/v2
   WORDPRESS_CUSTOM_API_URL=https://your-wordpress-site.com/wp-json/rentals/v1
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   EMAIL_FROM=noreply@yourdomain.com
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASSWORD=your_sendgrid_api_key
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## WordPress Setup

### Required WordPress Plugin

Install the included `rental-system-wp-plugin` to add custom post types and REST API endpoints:

1. Upload `rental-system-wp-plugin` folder to `/wp-content/plugins/`
2. Activate the plugin in WordPress admin
3. Configure rental settings under "Rental Settings"

### Plugin Features

- Custom post type: "Rentals"
- Custom fields: Price, availability, specifications
- Booking management system
- REST API endpoints for rentals, bookings, and availability
- Email notification triggers

### Custom Post Type Structure

```php
// Rental Item Fields
- Title
- Description
- Price per day/hour/week
- Category (car, equipment, property, etc.)
- Specifications (custom fields)
- Featured image & gallery
- Availability calendar
- Inventory count
```

## Project Structure

```
├── app/
│   ├── page.tsx                      # Home page (rental listings)
│   ├── rentals/
│   │   ├── page.tsx                  # Browse all rentals
│   │   └── [slug]/
│   │       └── page.tsx              # Rental detail & booking
│   ├── dashboard/
│   │   ├── page.tsx                  # Customer dashboard
│   │   ├── bookings/
│   │   │   └── page.tsx              # My bookings
│   │   └── profile/
│   │       └── page.tsx              # Profile settings
│   ├── checkout/
│   │   └── page.tsx                  # Checkout & payment
│   ├── api/
│   │   ├── bookings/
│   │   │   └── route.ts              # Booking API endpoint
│   │   ├── payments/
│   │   │   └── route.ts              # Stripe webhook
│   │   └── availability/
│   │       └── route.ts              # Check availability
│   ├── layout.tsx                    # Root layout
│   └── globals.css                   # Global styles
├── components/
│   ├── BookingCalendar.tsx          # Availability calendar
│   ├── RentalCard.tsx               # Rental item card
│   ├── SearchFilters.tsx            # Search & filter UI
│   └── PaymentForm.tsx              # Stripe payment form
├── lib/
│   ├── wordpress.ts                  # WordPress API functions
│   ├── stripe.ts                     # Stripe integration
│   ├── email.ts                      # Email notifications
│   └── utils.ts                      # Utility functions
├── types/
│   └── index.ts                      # TypeScript types
├── public/                           # Static assets
├── .env.example                      # Environment variables template
└── README.md                         # This file
```

## Key Features Explained

### 1. Real-Time Availability Calendar

The booking calendar shows real-time availability fetched from WordPress:

```typescript
const availability = await checkAvailability(rentalId, startDate, endDate);
```

- Color-coded dates (available, booked, unavailable)
- Date range selection
- Minimum/maximum rental periods
- Blackout dates support

### 2. Booking Management

Complete booking workflow:

1. Select rental item
2. Choose dates on calendar
3. Review pricing (automatic calculation)
4. Add customer details
5. Process payment via Stripe
6. Confirmation email sent
7. Booking stored in WordPress

### 3. Customer Dashboard

Users can:
- View all bookings (past, current, upcoming)
- Cancel bookings (within policy)
- Download invoices
- Leave reviews
- Update profile

### 4. Payment Processing

Stripe integration for secure payments:
- Credit/debit card payments
- Payment intent API
- Webhook handling
- Automatic receipt generation
- Refund support

### 5. Search & Filtering

Advanced filtering options:
- Category (car, equipment, property, etc.)
- Price range
- Availability dates
- Location
- Features/specifications
- Rating

### 6. Email Notifications

Automated emails for:
- Booking confirmation
- Payment receipt
- Reminder before rental starts
- Rental completion
- Review request
- Cancellation confirmation

### 7. Inventory Management

Track rental items:
- Multiple units per item
- Real-time availability count
- Automatic overbooking prevention
- Maintenance scheduling
- Item status tracking

## WordPress REST API Endpoints

### Rentals

```
GET    /wp-json/rentals/v1/items
GET    /wp-json/rentals/v1/items/{id}
GET    /wp-json/rentals/v1/items/{id}/availability
POST   /wp-json/rentals/v1/bookings
GET    /wp-json/rentals/v1/bookings/{id}
PUT    /wp-json/rentals/v1/bookings/{id}/cancel
GET    /wp-json/rentals/v1/categories
POST   /wp-json/rentals/v1/reviews
```

## Customization

### Pricing Rules

Edit `lib/pricing.ts` to customize pricing logic:

```typescript
// Daily pricing
// Weekly discounts (7+ days = 15% off)
// Monthly discounts (30+ days = 30% off)
// Seasonal pricing
// Dynamic pricing based on demand
```

### Styling

Customize Tailwind theme in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      brand: { /* your colors */ }
    }
  }
}
```

### Rental Categories

Modify in WordPress plugin or edit `types/index.ts`:

```typescript
type RentalCategory = 'car' | 'equipment' | 'property' | 'boat' | 'custom';
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add all environment variables
4. Deploy!

### Environment Variables

Required for production:
- `WORDPRESS_API_URL`
- `WORDPRESS_CUSTOM_API_URL`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- Email configuration (SMTP)

### Other Platforms

Compatible with:
- Netlify
- AWS Amplify
- Cloudflare Pages
- DigitalOcean App Platform

## Performance

- **Lighthouse Score**: 95+/100
- **ISR Revalidation**: 60 seconds
- **Optimized Images**: Next.js Image component
- **Code Splitting**: Automatic
- **Database Queries**: Cached & optimized

## Security

- 🔒 Stripe PCI compliance
- 🛡️ CSRF protection
- 🔐 Secure authentication
- 🚫 SQL injection prevention
- ✅ Input validation & sanitization

## Testing

Run tests:
```bash
npm test                  # Unit tests
npm run test:e2e         # End-to-end tests
npm run test:integration # Integration tests
```

## Stripe Test Cards

For testing payments:
```
Success: 4242 4242 4242 4242
Decline: 4000 0000 0000 0002
3D Secure: 4000 0025 0000 3155
```

## Support & Documentation

- 📧 Email: support@nextjswordpress.com
- 📚 Docs: https://nextjswordpress.com/docs/rental-system
- 💬 Discord: https://discord.gg/nextjswordpress
- 🐛 Issues: GitHub Issues

## License

Commercial License - Single Site

This template includes:
- Full source code
- WordPress plugin
- Documentation
- Lifetime updates
- 6 months premium support

---

Built with ❤️ by NextJS WordPress
