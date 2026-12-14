import type { CartItem } from '../types/shop';

interface CartPanelProps {
  items: CartItem[];
  onChangeQty: (productId: number, delta: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
}

export default function CartPanel({
  items,
  onChangeQty,
  onRemove,
  onClear,
}: CartPanelProps) {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  return (
    <aside className="cart-panel">
      <div className="cart-panel__header">
        <h2 className="cart-panel__title">Cart</h2>
        {items.length > 0 && (
          <button type="button" className="btn-danger-ghost" onClick={onClear}>
            Clear
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="empty-state">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-panel__list">
            {items.map((item) => (
              <li key={item.product.id} className="cart-item">
                <div className="cart-item__top">
                  <div className="cart-item__title">{item.product.title}</div>
                  <div className="cart-item__price">
                    ${(item.quantity * item.product.price).toFixed(2)}
                  </div>
                </div>
                <div className="cart-item__controls">
                  <div className="cart-item__qty-group">
                    <button
                      type="button"
                      className="btn-qty"
                      aria-label={`Decrease ${item.product.title} quantity`}
                      onClick={() => onChangeQty(item.product.id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      className="btn-qty"
                      aria-label={`Increase ${item.product.title} quantity`}
                      onClick={() => onChangeQty(item.product.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn-danger-ghost"
                    onClick={() => onRemove(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-panel__footer">
            <div className="cart-panel__total">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
