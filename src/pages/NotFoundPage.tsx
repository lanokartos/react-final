import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="status-box">
      <h2>Page not found</h2>
      <Link className="product-details__back" to="/">
        Go to catalog
      </Link>
    </div>
  );
}
