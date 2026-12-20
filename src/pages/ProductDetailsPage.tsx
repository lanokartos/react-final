import { Link, useParams } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useProduct } from '../hooks/useProducts';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const addToCart = useCartStore((state) => state.addToCart);
  const { data: product, isPending, error, refetch } = useProduct(id);

  if (isPending) {
    return <div className="status-box">Loading product...</div>;
  }
  if (error !== null) {
    return (
      <div className="status-box status-box--error">
        <p>Error: {error.message}</p>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => refetch()}
        >
          Try again
        </button>
      </div>
    );
  }
  if (!product) {
    return <div className="status-box">Product not found.</div>;
  }

  return (
    <div className="product-details">
      <Link className="product-details__back" to="/">
        Back to catalog
      </Link>
      <div className="product-details__card">
        <img
          className="product-details__image"
          src={product.image}
          alt={product.title}
        />
        <div className="product-details__info">
          <span className="product-card__category">{product.category}</span>
          <h1 className="product-details__title">{product.title}</h1>
          <div className="product-details__meta">
            {product.brand && <span>Brand: {product.brand}</span>}
            {product.rating !== undefined && (
              <span>Rating: {product.rating}</span>
            )}
            {product.stock !== undefined && (
              <span>In stock: {product.stock}</span>
            )}
          </div>
          <p className="product-card__description">{product.description}</p>
          <div className="product-details__actions">
            <span className="product-card__price">
              ${product.price.toFixed(2)}
            </span>
            <button
              type="button"
              className="btn-primary"
              onClick={() => addToCart(product)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
