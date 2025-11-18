import { getProductBySlug, getRelatedProducts } from '@/lib/woocommerce';
import { notFound } from 'next/navigation';

export const revalidate = 60;

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.id, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600">
        <a href="/" className="hover:text-blue-600">Home</a>
        {' > '}
        <a href="/products" className="hover:text-blue-600">Products</a>
        {' > '}
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Images */}
        <div>
          <div className="relative h-[500px] bg-gray-200 rounded-lg overflow-hidden mb-4">
            {product.images?.[0] && (
              <img
                src={product.images[0].src}
                alt={product.name}
                className="w-full h-full object-contain"
              />
            )}
            {product.on_sale && (
              <span className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                SALE
              </span>
            )}
          </div>

          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-5 gap-4">
              {product.images.slice(0, 5).map((image, index) => (
                <div key={index} className="h-24 bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-blue-600">
                  <img
                    src={image.src}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              <span className="text-yellow-400 text-lg">★★★★★</span>
              <span className="ml-2 text-gray-600">
                {product.average_rating} ({product.rating_count} reviews)
              </span>
            </div>
            {product.stock_status === 'instock' ? (
              <span className="text-green-600 font-semibold">✓ In Stock</span>
            ) : (
              <span className="text-red-600 font-semibold">Out of Stock</span>
            )}
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-blue-600">${product.price}</span>
              {product.regular_price !== product.price && (
                <>
                  <span className="text-2xl text-gray-400 line-through">
                    ${product.regular_price}
                  </span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full font-semibold">
                    Save {Math.round(((parseFloat(product.regular_price) - parseFloat(product.price)) / parseFloat(product.regular_price)) * 100)}%
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mb-8">
            <div className="flex gap-4 mb-4">
              <div className="flex items-center border rounded-lg">
                <button className="px-4 py-2 hover:bg-gray-100">−</button>
                <input
                  type="number"
                  value="1"
                  className="w-16 text-center border-x py-2"
                  readOnly
                />
                <button className="px-4 py-2 hover:bg-gray-100">+</button>
              </div>
              <button className="flex-1 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700">
                Add to Cart
              </button>
              <button className="border px-4 rounded-lg hover:bg-gray-50">
                ♡
              </button>
            </div>
            <button className="w-full bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500">
              Buy Now
            </button>
          </div>

          {/* Features */}
          <div className="border-t pt-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-green-600">✓</span>
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-green-600">✓</span>
              <span>30-day money-back guarantee</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-green-600">✓</span>
              <span>Secure checkout with SSL encryption</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-green-600">✓</span>
              <span>24/7 customer support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mb-16">
        <div className="border-b mb-6">
          <div className="flex gap-8">
            <button className="pb-4 border-b-2 border-blue-600 font-semibold">
              Description
            </button>
            <button className="pb-4 text-gray-600 hover:text-gray-900">
              Specifications
            </button>
            <button className="pb-4 text-gray-600 hover:text-gray-900">
              Reviews ({product.rating_count})
            </button>
          </div>
        </div>

        <div className="prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: product.description }} />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <a
                key={relatedProduct.id}
                href={`/products/${relatedProduct.slug}`}
                className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gray-200">
                  {relatedProduct.images?.[0] && (
                    <img
                      src={relatedProduct.images[0].src}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">
                    {relatedProduct.name}
                  </h3>
                  <div className="text-xl font-bold text-blue-600">
                    ${relatedProduct.price}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
