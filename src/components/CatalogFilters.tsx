import { memo } from 'react';

interface CatalogFiltersProps {
  search: string;
  selectedCategory: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onReset: () => void;
}

const CatalogFilters = memo(function CatalogFilters({
  search,
  selectedCategory,
  categories,
  onSearchChange,
  onCategoryChange,
  onReset,
}: CatalogFiltersProps) {
  return (
    <form className="filters-bar" onSubmit={(e) => e.preventDefault()}>
      <div className="filters-bar__field">
        <label className="filters-bar__label" htmlFor="search-input">
          Search
        </label>
        <input
          id="search-input"
          className="filters-bar__input"
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="filters-bar__field">
        <label className="filters-bar__label" htmlFor="category-select">
          Category
        </label>
        <select
          id="category-select"
          className="filters-bar__select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <button type="button" className="btn-secondary" onClick={onReset}>
        Reset
      </button>
    </form>
  );
});

export default CatalogFilters;
