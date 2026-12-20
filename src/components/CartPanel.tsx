import { Link } from 'react-router-dom';
import type { CartItem } from '../types/shop';
import { createContext, useContext, type ReactNode } from 'react';
import { useCartStore } from '../store/useCartStore';

interface CartPanelContextValue {
  items: CartItem[];
  totalPrice: number;
  changeQty: (productId: number, delta: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

const CartPanelContext = createContext<CartPanelContextValue | null>(null);

function useCartPanel(): CartPanelContextValue {
  const context = useContext(CartPanelContext);
  if (!context) {
    throw new Error('useCartPanel must be used within CartPanel');
  }
  return context;
}

function CartPanelRoot({
  children,
  className = 'cart-panel',
}: {
  children: ReactNode;
  className?: string;
}) {
  const items = useCartStore((state) => state.items);
  const changeQty = useCartStore((state) => state.changeQty);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPrice = useCartStore((state) =>
    state.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    ),
  );

  return (
    <CartPanelContext.Provider
      value={{ items, totalPrice, changeQty, removeFromCart, clearCart }}
    >
      <aside className={className}>{children}</aside>
    </CartPanelContext.Provider>
  );
}

function CartPanelHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="cart-panel__header">
      <h2 className="cart-panel__title">{title}</h2>
      {children}
    </div>
  );
}

function CartPanelClearButton() {
  const { items, clearCart } = useCartPanel();
  if (items.length === 0) {
    return null;
  } else {
    return (
      <button type="button" className="btn-danger-ghost" onClick={clearCart}>
        Clear
      </button>
    );
  }
}

function CartPanelItems({ editable = false }: { editable?: boolean }) {
  const { items, changeQty, removeFromCart } = useCartPanel();
  if (items.length === 0) {
    return <p className="empty-state">Your cart is empty.</p>;
  }
  return (
    <ul className="cart-panel__list">
      {items.map((item) => (
        <li key={item.product.id} className="cart-item">
          <div className="cart-item__top">
            <div className="cart-item__title">
              {editable
                ? item.product.title
                : `${item.product.title} × ${item.quantity}`}
            </div>
            <div className="cart-item__price">
              ${(item.quantity * item.product.price).toFixed(2)}
            </div>
          </div>
          {editable && (
            <div className="cart-item__controls">
              <div className="cart-item__qty-group">
                <button
                  type="button"
                  className="btn-qty"
                  aria-label={`Decrease ${item.product.title} quantity`}
                  onClick={() => changeQty(item.product.id, -1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className="btn-qty"
                  aria-label={`Increase ${item.product.title} quantity`}
                  onClick={() => changeQty(item.product.id, 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn-danger-ghost"
                onClick={() => removeFromCart(item.product.id)}
              >
                Remove
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

function CartPanelTotal() {
  const { items, totalPrice } = useCartPanel();
  if (items.length === 0) {
    return null;
  } else {
    return (
      <div className="cart-panel__total">
        <span>Total:</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
    );
  }
}

function CartPanelFooter({ children }: { children: ReactNode }) {
  const { items } = useCartPanel();
  if (items.length === 0) {
    return null;
  } else {
    return <div className="cart-panel__footer">{children}</div>;
  }
}

function CartPanelCheckoutLink() {
  return (
    <Link className="btn-primary" to="/checkout">
      Proceed to checkout
    </Link>
  );
}

const CartPanel = Object.assign(CartPanelRoot, {
  Header: CartPanelHeader,
  ClearButton: CartPanelClearButton,
  Items: CartPanelItems,
  Total: CartPanelTotal,
  Footer: CartPanelFooter,
  CheckoutLink: CartPanelCheckoutLink,
});

export default CartPanel;
