import type { Product } from '../types/shop';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={product.image}
        alt={product.title}
      />
      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <Link className="product-card__link" to={`/products/${product.id}`}>
          <h2 className="product-card__title">{product.title}</h2>
        </Link>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__footer">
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
    </article>
  );
}
