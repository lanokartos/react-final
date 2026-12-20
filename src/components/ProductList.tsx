import type { Product } from '../types/shop';
import ProductCard from './ProductCard';
import { memo } from 'react';

interface ProductListProps {
  products: Product[];
}

const ProductList = memo(function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return <p className="empty-state">No products found.</p>;
  }
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id} className="product-grid__item">
          <ProductCard product={product}>
            <ProductCard.Image />
            <ProductCard.Body>
              <ProductCard.Category />
              <ProductCard.Title />
              <ProductCard.Description />
              <ProductCard.Footer>
                <ProductCard.Price />
                <ProductCard.AddButton />
              </ProductCard.Footer>
            </ProductCard.Body>
          </ProductCard>
        </li>
      ))}
    </ul>
  );
});

export default ProductList;
