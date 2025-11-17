import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts, getFeaturedImageUrl, getAuthorName } from '@/lib/wordpress';

export default async function Home() {
  const posts = await getAllPosts(10);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-bold text-gray-900">My Blog</h1>
        <p className="mt-4 text-xl text-gray-600">
          Powered by Next.js and WordPress
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => {
          const featuredImage = getFeaturedImageUrl(post);
          const authorName = getAuthorName(post);

          return (
            <article
              key={post.id}
              className="overflow-hidden rounded-lg border bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              {featuredImage && (
                <div className="relative h-48 w-full">
                  <Image
                    src={featuredImage}
                    alt={post.title.rendered}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div className="p-6">
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                  <Link
                    href={`/posts/${post.slug}`}
                    className="hover:text-blue-600"
                  >
                    {post.title.rendered}
                  </Link>
                </h2>

                <div className="mb-4 flex items-center gap-4 text-sm text-gray-600">
                  <span>{authorName}</span>
                  <span>•</span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                </div>

                <div
                  className="mb-4 text-gray-700 line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                />

                <Link
                  href={`/posts/${post.slug}`}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Read more →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
