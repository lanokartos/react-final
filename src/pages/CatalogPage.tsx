import CatalogFilters from '../components/CatalogFilters';
import ProductList from '../components/ProductList';
import { useState } from 'react';
import { fetchProducts } from '../api/products';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';

export default function CatalogPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data, isLoading, error } = useFetch(fetchProducts);
  const products = data ?? [];
  const debouncedSearch = useDebounce(search, 300);

  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === 'All' || product.category === selectedCategory) &&
      product.title
        .toLowerCase()
        .includes(debouncedSearch.trim().toLowerCase()),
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
      <ProductList products={filteredProducts} />
    </section>
  );
}
