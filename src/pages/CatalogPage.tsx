import CatalogFilters from '../components/CatalogFilters';
import ProductList from '../components/ProductList';
import type { Product } from '../types/shop';
import { useState, useEffect } from 'react';
import { fetchProducts } from '../api/products';

interface CatalogPageProps {
  onAddToCart: (product: Product) => void;
}

export default function CatalogPage({ onAddToCart }: CatalogPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    async function loadProducts() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchProducts(controller.signal);
        setProducts(data);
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
  }, []);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === 'All' || product.category === selectedCategory) &&
      product.title.toLowerCase().includes(search.trim().toLowerCase()),
  );
  function handleReset() {
    setSearch('');
    setSelectedCategory('All');
  }

  if (isLoading) {
    return <div className="status-box">Loading products...</div>;
  }
  if (error !== null) {
    return <div className="status-box status-box--error">Error: {error}</div>;
  }
  return (
    <section>
      <CatalogFilters
        search={search}
        selectedCategory={selectedCategory}
        categories={categories}
        onSearchChange={setSearch}
        onCategoryChange={setSelectedCategory}
        onReset={handleReset}
      />
      <ProductList products={filteredProducts} onAddToCart={onAddToCart} />
    </section>
  );
}
