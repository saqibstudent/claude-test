import WooCommerceRestApi from '@woocommerce/woocommerce-rest-api';

const api = new WooCommerceRestApi({
  url: process.env.WOOCOMMERCE_URL || 'https://your-store.com',
  consumerKey: process.env.WOOCOMMERCE_CONSUMER_KEY || '',
  consumerSecret: process.env.WOOCOMMERCE_CONSUMER_SECRET || '',
  version: 'wc/v3',
});

export interface Product {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  description: string;
  short_description: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: 'instock' | 'outofstock' | 'onbackorder';
  stock_quantity: number | null;
  categories: Array<{ id: number; name: string; slug: string }>;
  tags: Array<{ id: number; name: string; slug: string }>;
  images: Array<{ id: number; src: string; alt: string }>;
  attributes: Array<{ id: number; name: string; options: string[] }>;
  average_rating: string;
  rating_count: number;
  related_ids?: number[];
}

export interface Order {
  id: number;
  status: string;
  total: string;
  line_items: Array<{
    product_id: number;
    name: string;
    quantity: number;
    total: string;
  }>;
  billing: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
}

/**
 * Get all products with optional filters
 */
export async function getProducts(params?: {
  per_page?: number;
  page?: number;
  category?: string;
  tag?: string;
  on_sale?: boolean;
  featured?: boolean;
  min_price?: number;
  max_price?: number;
  orderby?: 'date' | 'price' | 'popularity' | 'rating';
  order?: 'asc' | 'desc';
}): Promise<Product[]> {
  try {
    const response = await api.get('products', params || {});
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

/**
 * Get featured products
 */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return getProducts({
    per_page: limit,
    featured: true,
    orderby: 'popularity',
  });
}

/**
 * Get a single product by slug
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const response = await api.get('products', { slug });
    return response.data.length > 0 ? response.data[0] : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

/**
 * Get a single product by ID
 */
export async function getProductById(id: number): Promise<Product | null> {
  try {
    const response = await api.get(`products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

/**
 * Get related products
 */
export async function getRelatedProducts(
  productId: number,
  limit = 4
): Promise<Product[]> {
  try {
    const product = await getProductById(productId);
    if (!product || !product.related_ids || product.related_ids.length === 0) {
      return [];
    }

    const relatedIds = product.related_ids.slice(0, limit);
    const relatedProducts = await Promise.all(
      relatedIds.map((id) => getProductById(id))
    );

    return relatedProducts.filter((p): p is Product => p !== null);
  } catch (error) {
    console.error('Error fetching related products:', error);
    return [];
  }
}

/**
 * Get products by category
 */
export async function getProductsByCategory(
  categorySlug: string,
  limit = 20
): Promise<Product[]> {
  try {
    // First get the category ID
    const categories = await api.get('products/categories', { slug: categorySlug });
    if (categories.data.length === 0) return [];

    const categoryId = categories.data[0].id;

    return getProducts({
      per_page: limit,
      category: String(categoryId),
    });
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
}

/**
 * Search products
 */
export async function searchProducts(query: string): Promise<Product[]> {
  try {
    const response = await api.get('products', {
      search: query,
      per_page: 20,
    });
    return response.data;
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
}

/**
 * Get product categories
 */
export async function getCategories(): Promise<Array<{ id: number; name: string; slug: string; count: number }>> {
  try {
    const response = await api.get('products/categories', {
      per_page: 100,
      hide_empty: true,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

/**
 * Create an order
 */
export async function createOrder(orderData: {
  payment_method: string;
  payment_method_title: string;
  set_paid: boolean;
  billing: Order['billing'];
  line_items: Array<{
    product_id: number;
    quantity: number;
  }>;
}): Promise<{ success: boolean; order?: Order; error?: string }> {
  try {
    const response = await api.post('orders', orderData);
    return { success: true, order: response.data };
  } catch (error: any) {
    console.error('Error creating order:', error);
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to create order',
    };
  }
}

/**
 * Get order by ID
 */
export async function getOrder(orderId: number): Promise<Order | null> {
  try {
    const response = await api.get(`orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching order:', error);
    return null;
  }
}

/**
 * Get orders for a customer
 */
export async function getCustomerOrders(customerId: number): Promise<Order[]> {
  try {
    const response = await api.get('orders', {
      customer: customerId,
      per_page: 100,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching customer orders:', error);
    return [];
  }
}

/**
 * Update product stock quantity
 */
export async function updateProductStock(
  productId: number,
  stockQuantity: number
): Promise<boolean> {
  try {
    await api.put(`products/${productId}`, {
      stock_quantity: stockQuantity,
    });
    return true;
  } catch (error) {
    console.error('Error updating product stock:', error);
    return false;
  }
}

/**
 * Get product reviews
 */
export async function getProductReviews(productId: number): Promise<Array<{
  id: number;
  product_id: number;
  reviewer: string;
  reviewer_email: string;
  review: string;
  rating: number;
  verified: boolean;
  date_created: string;
}>> {
  try {
    const response = await api.get('products/reviews', {
      product: [productId],
      per_page: 100,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return [];
  }
}

/**
 * Create a product review
 */
export async function createReview(reviewData: {
  product_id: number;
  review: string;
  reviewer: string;
  reviewer_email: string;
  rating: number;
}): Promise<boolean> {
  try {
    await api.post('products/reviews', reviewData);
    return true;
  } catch (error) {
    console.error('Error creating review:', error);
    return false;
  }
}
