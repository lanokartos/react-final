import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { submitOrder } from '../api/orders';
import CheckoutPage from '../pages/CheckoutPage';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types/shop';

vi.mock('../api/orders', () => ({
  submitOrder: vi.fn(),
}));

const mockProduct: Product = {
  id: 1,
  title: 'Alpha Phone',
  price: 100,
  category: 'smartphones',
  description: 'Compact phone',
  image: 'phone.jpg',
};

function renderCheckout() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <CheckoutPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

function fillValidForm() {
  fireEvent.input(screen.getByLabelText('Full name'), {
    target: { value: 'Anna Petrenko' },
  });
  fireEvent.input(screen.getByLabelText('Email'), {
    target: { value: 'anna@gmail.com' },
  });
  fireEvent.input(screen.getByLabelText('Phone'), {
    target: { value: '+380991234567' },
  });
  fireEvent.input(screen.getByLabelText('Delivery address'), {
    target: { value: 'Kyiv, Khreshchatyk 12' },
  });
}

describe('CheckoutPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    useAuthStore.setState({ user: null, error: null });
    useCartStore.setState({
      items: [{ product: mockProduct, quantity: 2 }],
    });
  });

  it('shows Zod validation errors and skips submit when fields are empty', async () => {
    renderCheckout();

    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

    expect(
      await screen.findByText('Enter at least 2 characters'),
    ).toBeInTheDocument();
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument();
    expect(
      screen.getByText('Phone must be at least 10 digits'),
    ).toBeInTheDocument();
    expect(screen.getByText('Enter your delivery address')).toBeInTheDocument();
    expect(screen.getByLabelText('Full name')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(submitOrder).not.toHaveBeenCalled();
  });

  it('submits order, shows confirmation and clears the cart', async () => {
    vi.mocked(submitOrder).mockResolvedValueOnce({
      id: 101,
      total: 200,
      discountedTotal: 200,
      totalProducts: 1,
      totalQuantity: 2,
    });

    renderCheckout();
    fillValidForm();

    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

    expect(await screen.findByText('Order placed!')).toBeInTheDocument();
    expect(
      screen.getByText('Thank you, Anna Petrenko. Order #101 ($200.00)'),
    ).toBeInTheDocument();
    expect(submitOrder).toHaveBeenCalledWith(
      {
        userId: 1,
        products: [{ id: 1, quantity: 2 }],
      },
      expect.anything(),
    );
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('displays server error when order submission fails', async () => {
    vi.mocked(submitOrder).mockRejectedValueOnce(
      new Error('Server unavailable'),
    );

    renderCheckout();
    fillValidForm();

    fireEvent.click(screen.getByRole('button', { name: 'Place order' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Server unavailable',
    );
    expect(useCartStore.getState().items).toHaveLength(1);
  });
});
