import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types/shop';
import { fetchProductById } from '../api/products';

interface ProductDetailsPageProps {
  onAddToCart: (product: Product) => void;
}

export default function ProductDetailsPage({
  onAddToCart,
}: ProductDetailsPageProps) {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      if (!id) {
        setIsLoading(false);
        setError('Product was not found');
        return;
      }
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProductById(id, controller.signal);
        setProduct(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setError(
          err instanceof Error ? err.message : 'Failed to load products',
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    loadProducts();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (isLoading) {
    return <div className="status-box">Loading products...</div>;
  }
  if (error !== null) {
    return <div className="status-box status-box--error">Error: {error}</div>;
  }
  if (product === null) {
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
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            <button type="button" className="btn-primary" onClick={() => onAddToCart(product)}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
