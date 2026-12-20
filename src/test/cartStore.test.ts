import { beforeEach, describe, expect, it } from 'vitest';
import type { Product } from '../types/shop';
import { useCartStore } from '../store/useCartStore';

const mockProduct: Product = {
  id: 1,
  title: 'Test Phone',
  price: 100,
  category: 'phones',
  description: 'Test',
  image: 'test.jpg',
};

describe('useCartStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ items: [] });
  });

  it('adds a product and increments quantity on repeat add', () => {
    useCartStore.getState().addToCart(mockProduct);
    useCartStore.getState().addToCart(mockProduct);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe(1);
    expect(items[0].quantity).toBe(2);
  });

  it('decrements quantity and removes product when quantity reaches 0', () => {
    useCartStore.getState().addToCart(mockProduct);
    useCartStore.getState().addToCart(mockProduct);

    useCartStore.getState().changeQty(1, -1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);

    useCartStore.getState().changeQty(1, -1);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('removes a product and clears the cart', () => {
    useCartStore.getState().addToCart(mockProduct);
    useCartStore.getState().removeFromCart(1);
    expect(useCartStore.getState().items).toHaveLength(0);

    useCartStore.getState().addToCart(mockProduct);
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
