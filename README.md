```mermaid
flowchart TD
App -->|"storeName, totalProducts, cartCount"| Header
App -->|"products, onAddToCart"| ProductList
App -->|"items, onChangeQty, onRemove, onClear"| CartPanel
App -->|"search, selectedCategory, categories, onSearchChange, onCategoryChange, onReset"| CatalogFilters
ProductList -->|"product, onAddToCart"| ProductCard
```
