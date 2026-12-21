import CatalogFilters from '../components/CatalogFilters';
import ProductList from '../components/ProductList';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useCallback, useMemo, useState } from 'react';

export default function CatalogPage() {
  useDocumentTitle('Catalog | Shop');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data, isPending, error, refetch } = useProducts();
  const debouncedSearch = useDebounce(search, 300);

  const categories = useMemo(() => {
    const items = data ?? [];
    return ['All', ...new Set(items.map((p) => p.category))];
  }, [data]);

  const filteredProducts = useMemo(() => {
    const items = data ?? [];
    const query = debouncedSearch.trim().toLowerCase();
    return items.filter(
      (product) =>
        (selectedCategory === 'All' || product.category === selectedCategory) &&
        product.title.toLowerCase().includes(query),
    );
  }, [data, selectedCategory, debouncedSearch]);

  const handleReset = useCallback(() => {
    setSearch('');
    setSelectedCategory('All');
  }, []);

  if (isPending) {
    return <div className="status-box">Loading products...</div>;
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
