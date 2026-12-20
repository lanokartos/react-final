import { Link } from 'react-router-dom';
import CartPanel from '../components/CartPanel';

export default function CartPage() {
  return (
    <section>
      <Link className="product-details__back" to="/">
        Continue shopping
      </Link>
      <CartPanel>
        <CartPanel.Header title="Cart">
          <CartPanel.ClearButton />
        </CartPanel.Header>
        <CartPanel.Items editable />
        <CartPanel.Footer>
          <CartPanel.CheckoutLink />
          <CartPanel.Total />
        </CartPanel.Footer>
      </CartPanel>
    </section>
  );
}
