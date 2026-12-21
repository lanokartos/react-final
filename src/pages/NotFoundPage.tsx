import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page not found | Shop');
  return (
    <div className="status-box">
      <h2>Page not found</h2>
      <Link className="product-details__back" to="/">
        Go to catalog
      </Link>
    </div>
  );
}
