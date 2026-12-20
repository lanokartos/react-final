import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchProducts } from '../api/products';
import CatalogPage from '../pages/CatalogPage';
import type { Product } from '../types/shop';

vi.mock('../api/products', () => ({
  fetchProducts: vi.fn(),
  fetchProductById: vi.fn(),
}));

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Alpha Phone',
    price: 499,
    category: 'smartphones',
    description: 'Compact phone',
    image: 'phone.jpg',
  },
  {
    id: 2,
    title: 'Beta Laptop',
    price: 1299,
    category: 'laptops',
    description: 'Work laptop',
    image: 'laptop.jpg',
  },
];

function renderCatalog() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <CatalogPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('CatalogPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading state and renders products from API', async () => {
    vi.mocked(fetchProducts).mockResolvedValueOnce(mockProducts);

    renderCatalog();

    expect(screen.getByText('Loading products...')).toBeInTheDocument();
    expect(await screen.findByText('Alpha Phone')).toBeInTheDocument();
    expect(screen.getByText('Beta Laptop')).toBeInTheDocument();
  });

  it('shows error state and refetches products on Try again', async () => {
    vi.mocked(fetchProducts)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce(mockProducts);

    renderCatalog();

    expect(await screen.findByText('Error: Network error')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('Alpha Phone')).toBeInTheDocument();
    expect(fetchProducts).toHaveBeenCalledTimes(2);
  });

  it('shows empty state when search finds no matching products', async () => {
    vi.mocked(fetchProducts).mockResolvedValueOnce(mockProducts);

    renderCatalog();

    expect(await screen.findByText('Alpha Phone')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Search'), {
      target: { value: 'zzzzz' },
    });

    expect(await screen.findByText('No products found.')).toBeInTheDocument();
  });
});
