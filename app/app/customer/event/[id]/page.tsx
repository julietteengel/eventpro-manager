import CustomerEventPageContent from '@/components/CustomerEventPageContent';
import { graphqlRequest } from '@/lib/graphql-client';

interface Product {
  id: string;
  name: string;
  description: string;
  base_price: number;
  current_price: number;
  product_event_date?: string;
}

interface CustomerEventPageProps {
  params: {
    id: string;
  };
}

const GET_PRODUCT_QUERY = `
  query GetProduct($id: ID!) {
    product(id: $id) {
      id
      name
      description
      base_price
      current_price
      product_event_date
    }
  }
`;

async function getProduct(id: string): Promise<Product | null> {
  try {
    const data = await graphqlRequest<{ product: Product }>(
      GET_PRODUCT_QUERY,
      { id }
    );
    return data.product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function CustomerEventPage({ params }: CustomerEventPageProps) {
  const product = await getProduct(params.id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Event Not Found</h1>
          <p className="text-gray-600">The event you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  // Transform product to match Event interface expected by CustomerEventPageContent
  const event = {
    id: product.id,
    name: product.name,
    category: 'Event', // Product doesn't have category in schema
    price: product.current_price || product.base_price,
    description: product.description || 'Experience an unforgettable event',
    image: '/api/placeholder/400/320', // Product doesn't have images in schema
    date: product.product_event_date || new Date().toISOString(),
  };

  return <CustomerEventPageContent event={event} />;
}