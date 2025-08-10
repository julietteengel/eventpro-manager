"use client"
import { mockEvents } from '@/lib/mockData';
import EventPageContent from '@/components/EventPageContent';
import { useEffect, useState } from 'react';
import { Product } from '@/app/products/page';
import { graphqlRequest } from '@/lib/graphql-client';

interface EventPageProps {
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

export default async function EventPage({ params }: EventPageProps) {


    const product = await getProduct(params.id);

  if (!product) {
    return (
      <div>Event Not Found</div>
    );
  }

  return <EventPageContent event={product} />;
}