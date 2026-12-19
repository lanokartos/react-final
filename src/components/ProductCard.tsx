import type { Product } from '../types/shop';
import { Link } from 'react-router-dom';
import { createContext } from 'react';
import { useContext, type ReactNode } from 'react';
import { useCartStore } from '../store/useCartStore';

const ProductCardContext = createContext<Product | null>(null);

function useProductCard(): Product {
  const context = useContext(ProductCardContext);
  if (!context) {
    throw new Error('useProductCard must be used within ProductCardContext');
  }
  return context;
}

function ProductCardRoot({
  product,
  children,
}: {
  product: Product;
  children: ReactNode;
}) {
  return (
    <ProductCardContext.Provider value={product}>
      <article className="product-card">{children}</article>
    </ProductCardContext.Provider>
  );
}

function ProductCardImage() {
  const product = useProductCard();

  return (
    <img
      className="product-card__image"
      src={product.image}
      alt={product.title}
    />
  );
}

function ProductCardBody({ children }: { children: ReactNode }) {
  return <div className="product-card__body">{children}</div>;
}

function ProductCardCategory() {
  const product = useProductCard();
  return <span className="product-card__category">{product.category}</span>;
}

function ProductCardTitle() {
  const product = useProductCard();
  return (
    <Link className="product-card__link" to={`/products/${product.id}`}>
      <h2 className="product-card__title">{product.title}</h2>
    </Link>
  );
}

function ProductCardDescription() {
  const product = useProductCard();
  return <p className="product-card__description">{product.description}</p>;
}

function ProductCardFooter({ children }: { children: ReactNode }) {
  return <div className="product-card__footer">{children}</div>;
}

function ProductCardPrice() {
  const product = useProductCard();
  return (
    <span className="product-card__price">${product.price.toFixed(2)}</span>
  );
}

function ProductCardAddButton() {
  const addToCart = useCartStore((state) => state.addToCart);
  const product = useProductCard();
  return (
    <button
      type="button"
      className="btn-primary"
      onClick={() => addToCart(product)}
    >
      Add to cart
    </button>
  );
}

const ProductCard = Object.assign(ProductCardRoot, {
  Image: ProductCardImage,
  Body: ProductCardBody,
  Category: ProductCardCategory,
  Title: ProductCardTitle,
  Description: ProductCardDescription,
  Footer: ProductCardFooter,
  Price: ProductCardPrice,
  AddButton: ProductCardAddButton,
});

export default ProductCard;
