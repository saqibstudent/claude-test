const WORDPRESS_API_URL = process.env.WORDPRESS_API_URL || 'https://your-wordpress-site.com/wp-json/wp/v2';

export interface Post {
  id: number;
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  slug: string;
  date: string;
  author: number;
  featured_media: number;
  categories: number[];
  _embedded?: {
    author: Array<{
      name: string;
      avatar_urls: {
        [key: string]: string;
      };
    }>;
    'wp:featuredmedia': Array<{
      source_url: string;
      alt_text: string;
    }>;
  };
}

/**
 * Fetch all posts from WordPress
 */
export async function getAllPosts(limit = 10): Promise<Post[]> {
  const response = await fetch(
    `${WORDPRESS_API_URL}/posts?_embed&per_page=${limit}`,
    {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }

  return response.json();
}

/**
 * Fetch a single post by slug
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const response = await fetch(
    `${WORDPRESS_API_URL}/posts?slug=${slug}&_embed`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch post');
  }

  const posts = await response.json();
  return posts.length > 0 ? posts[0] : null;
}

/**
 * Fetch all post slugs for static generation
 */
export async function getAllPostSlugs(): Promise<string[]> {
  const response = await fetch(`${WORDPRESS_API_URL}/posts?per_page=100`);

  if (!response.ok) {
    throw new Error('Failed to fetch post slugs');
  }

  const posts = await response.json();
  return posts.map((post: Post) => post.slug);
}

/**
 * Get featured image URL from post
 */
export function getFeaturedImageUrl(post: Post): string | null {
  if (post._embedded?.['wp:featuredmedia']?.[0]?.source_url) {
    return post._embedded['wp:featuredmedia'][0].source_url;
  }
  return null;
}

/**
 * Get author name from post
 */
export function getAuthorName(post: Post): string {
  if (post._embedded?.author?.[0]?.name) {
    return post._embedded.author[0].name;
  }
  return 'Unknown Author';
}
