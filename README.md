# Next.js WordPress Template Marketplace

A modern template marketplace for selling WordPress and Next.js+WordPress headless templates.

## Features

- 🛒 Complete e-commerce system with shopping cart
- 💳 Stripe payment integration
- 🔐 User authentication and authorization
- 📦 Template categories (WordPress, Next.js+WordPress Headless)
- 🎨 Beautiful, responsive UI with Tailwind CSS
- 📊 Admin dashboard for managing templates
- 🔍 Template search and filtering
- ⭐ Ratings and reviews
- 📥 Instant template downloads after purchase

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your actual values
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                  # Next.js 14 App Router
│   ├── (marketing)/     # Marketing pages (home, templates, etc.)
│   ├── (dashboard)/     # User/admin dashboard
│   ├── api/             # API routes
│   └── layout.tsx       # Root layout
├── components/          # Reusable React components
├── lib/                 # Utilities and helpers
├── types/               # TypeScript type definitions
├── public/              # Static assets
└── templates/           # Template files for sale

```

## Templates Included

### WordPress Templates
1. **Modern Blog Theme** - Clean and minimal blog theme
2. **E-commerce Store** - Full-featured WooCommerce theme
3. **Portfolio Theme** - Creative portfolio showcase

### Next.js + WordPress Headless Templates
1. **Headless Blog** - Next.js with WordPress as CMS
2. **Headless E-commerce** - Next.js storefront with WordPress backend
3. **Headless Portfolio** - Modern portfolio with WordPress API

## Deployment

Deploy to Vercel:

```bash
vercel
```

## License

MIT License - see LICENSE file for details
