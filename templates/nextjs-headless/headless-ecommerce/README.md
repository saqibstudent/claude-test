# Headless E-commerce

Complete headless e-commerce solution combining Next.js performance with WordPress/WooCommerce flexibility.

## Features

- 🛒 Next.js 14 storefront
- 🔌 WooCommerce REST API integration
- 💳 Stripe payment processing
- 🔍 Advanced product search & filters
- 🛍️ Shopping cart with persistent state
- 👤 User authentication & profiles
- 📦 Order management
- 📊 Admin dashboard
- 📱 Mobile-optimized checkout
- ⚡ Lightning-fast performance

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Backend**: WordPress + WooCommerce
- **Payments**: Stripe
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+
- WordPress site with WooCommerce installed
- Stripe account for payments
- WooCommerce REST API keys

## Installation

1. **Install WooCommerce** on your WordPress site

2. **Generate API Keys**:
   - Go to WooCommerce > Settings > Advanced > REST API
   - Click "Add Key"
   - Set permissions to "Read/Write"
   - Save the Consumer Key and Consumer Secret

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Configure environment**:
   ```bash
   cp .env.example .env.local
   ```

   Add your credentials:
   ```env
   WORDPRESS_API_URL=https://your-site.com
   WC_CONSUMER_KEY=ck_xxxxx
   WC_CONSUMER_SECRET=cs_xxxxx
   STRIPE_PUBLISHABLE_KEY=pk_xxxxx
   STRIPE_SECRET_KEY=sk_xxxxx
   ```

5. **Run development server**:
   ```bash
   npm run dev
   ```

## WooCommerce Configuration

### Required Plugins

- WooCommerce (core)
- WooCommerce REST API

### Recommended Plugins

- WooCommerce Stripe Gateway
- WooCommerce PDF Invoices
- WooCommerce Google Analytics

### Settings

1. **Permalinks**: Set to "Post name"
2. **Products**: Add your products in WooCommerce
3. **Shipping**: Configure shipping zones
4. **Payments**: Enable Stripe gateway

## Project Structure

```
├── app/
│   ├── products/           # Product listing & details
│   ├── cart/               # Shopping cart
│   ├── checkout/           # Checkout flow
│   └── account/            # User account pages
├── components/
│   ├── ProductCard.tsx     # Product card component
│   ├── Cart.tsx            # Cart component
│   └── ...
├── lib/
│   ├── woocommerce.ts      # WooCommerce API client
│   ├── stripe.ts           # Stripe integration
│   └── store.ts            # Zustand state management
└── types/
    └── index.ts            # TypeScript types
```

## Key Features

### Product Catalog

- Grid/list view toggle
- Category filtering
- Price range filters
- Search functionality
- Sort by price, popularity, rating

### Shopping Cart

- Add/remove products
- Update quantities
- Apply coupon codes
- Persistent cart (localStorage)
- Cart total calculations

### Checkout

- Guest checkout
- Shipping address form
- Payment with Stripe
- Order confirmation
- Email notifications

### User Account

- Register/login
- Order history
- Address management
- Account details

## API Integration

### WooCommerce API

```typescript
import WooCommerceAPI from '@woocommerce/woocommerce-rest-api';

const api = new WooCommerceAPI({
  url: process.env.WORDPRESS_API_URL,
  consumerKey: process.env.WC_CONSUMER_KEY,
  consumerSecret: process.env.WC_CONSUMER_SECRET,
  version: 'wc/v3'
});
```

### Example: Fetch Products

```typescript
const products = await api.get('products', {
  per_page: 20,
  orderby: 'popularity'
});
```

## Deployment

### Environment Variables

Set these on your hosting platform:

- `WORDPRESS_API_URL`
- `WC_CONSUMER_KEY`
- `WC_CONSUMER_SECRET`
- `STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `NEXTAUTH_URL`
- `NEXTAUTH_SECRET`

### Vercel Deployment

```bash
vercel --prod
```

## Performance Optimization

- Static generation for product pages
- ISR for dynamic content
- Image optimization
- Code splitting
- Edge caching

## Security

- API keys in environment variables
- HTTPS required
- CSRF protection
- Input validation
- Secure payment processing

## Support

Email: support@nextjswordpress.com
Docs: https://nextjswordpress.com/docs/headless-ecommerce

## License

MIT License
