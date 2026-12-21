import type { Product } from '../types/shop';

interface DummyProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  rating?: number;
  brand?: string;
  stock?: number;
}

interface DummyProductsResponse {
  products: DummyProduct[];
  total: number;
}

const BASE_URL = 'https://dummyjson.com/products';

function mapProducts(item: DummyProduct): Product {
  return {
    id: item.id,
    title: item.title,
    price: item.price,
    category: item.category,
    description: item.description,
    image: item.thumbnail,
    rating: item.rating,
    brand: item.brand,
    stock: item.stock,
  };
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}?limit=24`, { signal });
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = (await response.json()) as DummyProductsResponse;
  return data.products.map(mapProducts);
}

export async function fetchProductById(
  id: number | string,
  signal?: AbortSignal,
): Promise<Product | null> {
  const response = await fetch(`${BASE_URL}/${id}`, { signal });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = (await response.json()) as DummyProduct;
  return mapProducts(data);
}
