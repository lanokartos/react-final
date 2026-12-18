import { Link } from 'react-router-dom';
import CartPanel from '../components/CartPanel';

export default function CartPage() {
  return (
    <section>
      <Link className="product-details__back" to="/">
        Continue shopping
      </Link>
      <CartPanel />
    </section>
  );
}
