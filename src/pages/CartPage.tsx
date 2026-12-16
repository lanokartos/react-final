import { Link } from 'react-router-dom';
import type { CartItem } from '../types/shop';
import CartPanel from '../components/CartPanel';

interface CartPageProps {
  items: CartItem[];
  onChangeQty: (productId: number, delta: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
}

export default function CartPage({
  items,
  onChangeQty,
  onRemove,
  onClear,
}: CartPageProps) {
  return (
    <section>
      <Link className="product-details__back" to="/">
        Continue shopping
      </Link>
      <CartPanel
        items={items}
        onChangeQty={onChangeQty}
        onRemove={onRemove}
        onClear={onClear}
      />
    </section>
  );
}
