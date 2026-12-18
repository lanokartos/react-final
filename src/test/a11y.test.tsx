import { render, waitFor } from '@testing-library/react';
import axe from 'axe-core';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';

const mockProduct = {
  id: 1,
  title: 'Test Headphones',
  description: 'Wireless headphones for testing accessibility.',
  category: 'electronics',
  price: 99.99,
  thumbnail: 'https://example.com/headphones.jpg',
  rating: 4.5,
  brand: 'AudioBrand',
  stock: 12,
};

function renderRoute(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

async function expectNoAxeViolations(container: HTMLElement) {
  const results = await axe.run(container);
  const summary = results.violations.map(
    (v) => `${v.id} (${v.impact ?? 'unknown'}): ${v.help}`,
  );
  expect(summary).toEqual([]);
}

describe('Accessibility (axe) checks across all routes', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        const body = url.includes('/products/1')
          ? mockProduct
          : { products: [mockProduct], total: 1 };
        return new Response(JSON.stringify(body), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('Catalog page (/) has no axe violations', async () => {
    const { container, getByText } = renderRoute('/');
    await waitFor(() => expect(getByText('Test Headphones')).toBeInTheDocument());
    await expectNoAxeViolations(container);
  });

  it('Product details page (/products/1) has no axe violations', async () => {
    const { container, getByText } = renderRoute('/products/1');
    await waitFor(() => expect(getByText('Test Headphones')).toBeInTheDocument());
    await expectNoAxeViolations(container);
  });

  it('Cart page (/cart) with item has no axe violations', async () => {
    localStorage.setItem(
      'Cart',
      JSON.stringify([
        {
          product: {
            id: 1,
            title: 'Test Headphones',
            description: 'Wireless headphones',
            category: 'electronics',
            price: 99.99,
            image: 'https://example.com/headphones.jpg',
          },
          quantity: 1,
        },
      ]),
    );
    const { container, getByText } = renderRoute('/cart');
    await waitFor(() => expect(getByText('Test Headphones')).toBeInTheDocument());
    await expectNoAxeViolations(container);
  });

  it('Checkout page (/checkout) with item has no axe violations', async () => {
    localStorage.setItem(
      'Cart',
      JSON.stringify([
        {
          product: {
            id: 1,
            title: 'Test Headphones',
            description: 'Wireless headphones',
            category: 'electronics',
            price: 99.99,
            image: 'https://example.com/headphones.jpg',
          },
          quantity: 1,
        },
      ]),
    );
    const { container, getByRole } = renderRoute('/checkout');
    await waitFor(() =>
      expect(getByRole('button', { name: 'Place order' })).toBeInTheDocument(),
    );
    await expectNoAxeViolations(container);
  });

  it('Login page (/login) has no axe violations', async () => {
    const { container, getByRole } = renderRoute('/login');
    await waitFor(() =>
      expect(getByRole('button', { name: 'Sign in' })).toBeInTheDocument(),
    );
    await expectNoAxeViolations(container);
  });

  it('NotFound page (/unknown) has no axe violations', async () => {
    const { container, getByText } = renderRoute('/unknown');
    await waitFor(() => expect(getByText('Page not found')).toBeInTheDocument());
    await expectNoAxeViolations(container);
  });
});
