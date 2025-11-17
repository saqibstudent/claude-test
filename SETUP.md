# Setup Guide for NextJS WordPress Template Marketplace

This guide will help you set up and run the template marketplace locally.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual values:

```env
# Database (for production)
DATABASE_URL=postgresql://user:password@localhost:5432/template_marketplace

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Overview

This is a complete template marketplace built with:

- **Next.js 14** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Stripe** for payments (mock implementation included)

## Features Included

### 1. **E-commerce System**
- ✅ Product catalog with filters
- ✅ Shopping cart with persistence
- ✅ Checkout flow
- ✅ Payment integration (Stripe mock)

### 2. **Template Categories**
- WordPress themes
- Next.js + WordPress headless templates

### 3. **User Interface**
- Responsive design
- Product cards with ratings
- Template detail pages
- Cart management
- Checkout page

### 4. **Sample Templates Included**

#### WordPress Themes:
1. **Modern Blog Theme** - Clean blog theme
2. **E-commerce Store Theme** - WooCommerce theme

#### Next.js Headless Templates:
1. **Headless Blog Starter** - Next.js + WordPress blog
2. **Headless E-commerce** - Next.js + WooCommerce store

## Directory Structure

```
├── app/                    # Next.js 14 App Router
│   ├── page.tsx           # Home page
│   ├── templates/         # Template listing & details
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout page
│   ├── success/           # Success page
│   └── about/             # About page
│
├── components/            # React components
│   ├── Header.tsx         # Site header with cart
│   ├── Footer.tsx         # Site footer
│   ├── Hero.tsx           # Hero section
│   └── TemplateCard.tsx   # Product card
│
├── lib/                   # Utilities & helpers
│   ├── data.ts            # Mock template data
│   ├── store.ts           # Zustand cart store
│   └── utils.ts           # Utility functions
│
├── types/                 # TypeScript types
│   └── index.ts           # Type definitions
│
├── templates/             # Actual template files
│   ├── wordpress/         # WordPress themes
│   └── nextjs-headless/   # Next.js templates
│
└── public/                # Static assets
```

## Development Workflow

### Adding New Templates

1. **Add template data** in `lib/data.ts`:

```typescript
{
  id: '7',
  name: 'Your Template Name',
  slug: 'your-template-slug',
  category: 'wordpress', // or 'nextjs-headless'
  price: 49.00,
  // ... other fields
}
```

2. **Create template files** in `templates/` directory

3. **Add template images** to `public/templates/`

### Customizing Styles

Edit `tailwind.config.js` to customize colors:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your color palette
      },
    },
  },
}
```

### Cart Functionality

The cart uses Zustand for state management. See `lib/store.ts` for implementation.

Cart features:
- Add/remove items
- Persistent storage (localStorage)
- Real-time total calculation

## Stripe Integration

### Development Mode

The current implementation uses a mock Stripe integration. To test:

1. Add items to cart
2. Go to checkout
3. Enter email and click "Pay"
4. You'll be redirected to success page

### Production Setup

1. **Get Stripe API keys** from https://stripe.com

2. **Install Stripe packages** (already in package.json):
   ```bash
   npm install stripe @stripe/stripe-js
   ```

3. **Update `.env.local`** with real keys

4. **Implement real Stripe checkout** in `app/api/checkout/route.ts`:

```typescript
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const body = await request.json();

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: body.items.map((item: any) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: 1,
    })),
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
  });

  return Response.json({ url: session.url });
}
```

## Database Setup (Optional)

For production, you'll want to store templates in a database instead of using mock data.

### Recommended Stack:
- PostgreSQL or MySQL
- Prisma ORM
- Vercel Postgres (for Vercel deployment)

### Setup Steps:

1. **Install Prisma**:
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```

2. **Create schema** in `prisma/schema.prisma`:
   ```prisma
   model Template {
     id          String   @id @default(cuid())
     name        String
     slug        String   @unique
     description String
     category    String
     price       Float
     // ... other fields
   }
   ```

3. **Migrate database**:
   ```bash
   npx prisma migrate dev
   ```

4. **Replace mock data** in `lib/data.ts` with database queries

## Deployment

### Vercel (Recommended)

1. **Push to GitHub**

2. **Import in Vercel**:
   - Go to https://vercel.com
   - Click "Import Project"
   - Select your repository

3. **Add environment variables** in Vercel dashboard

4. **Deploy**!

### Other Platforms

This Next.js app can be deployed to:
- Netlify
- AWS Amplify
- Cloudflare Pages
- DigitalOcean App Platform

## Testing the Marketplace

### Test Purchase Flow:

1. Browse templates at `/templates`
2. Click on a template to view details
3. Click "Add to Cart"
4. View cart at `/cart`
5. Click "Proceed to Checkout"
6. Enter email and click "Pay"
7. See success page at `/success`

### Test Features:

- ✅ Category filtering (WordPress / Next.js Headless)
- ✅ Template search
- ✅ Cart persistence (refresh page)
- ✅ Responsive design (mobile/tablet/desktop)
- ✅ Template ratings and reviews display

## Customization Ideas

1. **Add User Authentication**:
   - NextAuth.js for auth
   - User accounts
   - Purchase history

2. **Add Reviews System**:
   - User reviews
   - Rating functionality
   - Review moderation

3. **Add Admin Dashboard**:
   - Template management
   - Order tracking
   - Analytics

4. **Improve Search**:
   - Algolia integration
   - Advanced filters
   - Tags and categories

5. **Add Blog**:
   - Template tutorials
   - Release notes
   - SEO content

## Troubleshooting

### Cart not persisting?
- Check if localStorage is enabled in your browser
- Clear browser cache and reload

### Images not loading?
- Ensure image URLs in `lib/data.ts` are valid
- For local images, add them to `/public` directory

### Styles not applying?
- Run `npm run dev` to restart dev server
- Check Tailwind config is correct

## Support & Documentation

- **Email**: support@nextjswordpress.com
- **Docs**: See README.md for more details
- **Issues**: Check GitHub issues or create a new one

## Next Steps

1. ✅ Test the marketplace locally
2. ✅ Customize branding and colors
3. ✅ Add your own templates
4. ✅ Set up Stripe for real payments
5. ✅ Deploy to production
6. ✅ Add custom domain
7. ✅ Market your templates!

Happy selling! 🚀
