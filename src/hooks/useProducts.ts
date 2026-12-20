import { useQuery } from '@tanstack/react-query';
import { fetchProductById, fetchProducts } from '../api/products';

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: ({ signal }) => fetchProducts(signal),
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error('Product ID is missing');
      }
      return fetchProductById(id, signal);
    },
    enabled: Boolean(id),
  });
}
