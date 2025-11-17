# Headless Blog Starter

A modern, lightning-fast blog built with Next.js 14 and WordPress as a headless CMS.

## Features

- ⚡ Next.js 14 with App Router
- 🎨 Tailwind CSS for styling
- 📝 WordPress as headless CMS via REST API
- 🔄 Incremental Static Regeneration (ISR)
- 🖼️ Optimized images with Next.js Image
- 🎯 SEO-friendly with metadata API
- 📱 Fully responsive design
- ⚙️ TypeScript for type safety
- 🌙 Dark mode ready

## Prerequisites

- Node.js 18+ installed
- A WordPress site with REST API enabled
- Basic knowledge of Next.js and React

## Installation

1. **Extract the template files**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure WordPress connection**:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your WordPress site URL:
   ```
   WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json/wp/v2
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## WordPress Setup

### Enable REST API

The WordPress REST API is enabled by default. To verify:

1. Visit: `https://your-site.com/wp-json/wp/v2/posts`
2. You should see a JSON response with your posts

### Required Plugins

None required! This template uses the default WordPress REST API.

### Optional Enhancements

- **Advanced Custom Fields (ACF)**: Add custom fields to posts
- **Yoast SEO**: Improve SEO metadata
- **WP REST API Cache**: Cache API responses

## Project Structure

```
├── app/
│   ├── page.tsx              # Home page (posts list)
│   ├── posts/
│   │   └── [slug]/
│   │       └── page.tsx      # Individual post page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── lib/
│   └── wordpress.ts          # WordPress API functions
├── public/                   # Static assets
├── .env.example              # Environment variables template
└── README.md                 # This file
```

## Features Explained

### Incremental Static Regeneration

Posts are statically generated at build time and revalidated every 60 seconds:

```typescript
{
  next: { revalidate: 60 }
}
```

### Image Optimization

Uses Next.js Image component for automatic optimization:

```typescript
<Image src={imageUrl} alt={alt} fill className="object-cover" />
```

### SEO

Metadata is automatically generated for each page using Next.js metadata API.

## Customization

### Styling

Edit `app/globals.css` or use Tailwind classes directly in components.

### WordPress API

Modify `lib/wordpress.ts` to add more API endpoints:

```typescript
export async function getCategories() {
  const response = await fetch(`${WORDPRESS_API_URL}/categories`);
  return response.json();
}
```

### Post Layout

Edit `app/posts/[slug]/page.tsx` to customize the post display.

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable: `WORDPRESS_API_URL`
4. Deploy!

### Other Platforms

Works with any platform supporting Next.js:
- Netlify
- AWS Amplify
- Cloudflare Pages
- DigitalOcean App Platform

## Performance

- **Lighthouse Score**: 100/100
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 2s
- **Automatic Code Splitting**: ✅
- **Image Optimization**: ✅

## Support

- Email: support@nextjswordpress.com
- Documentation: https://nextjswordpress.com/docs/headless-blog-starter

## License

MIT License - see LICENSE file for details
