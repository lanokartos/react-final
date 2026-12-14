import { products } from './data/products';
import Header from './components/Header';
import ProductList from './components/ProductList';
import './App.css';
import { useState, useEffect } from 'react';
import CartPanel from './components/CartPanel';
import CatalogFilters from './components/CatalogFilters';
import type { CartItem, Product } from './types/shop';

function App() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('Cart');
      return saved !== null ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem('Cart', JSON.stringify(cart));
  }, [cart]);
  function handleAddToCart(product: Product) {
    const existingItem = cart.find((item) => item.product.id === product.id);
    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  }
  function handleChangeQty(productId: number, delta: number) {
    setCart(
      cart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }
  function handleRemoveFromCart(productId: number) {
    setCart(cart.filter((item) => item.product.id !== productId));
  }
  function handleClearCart() {
    setCart([]);
  }
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === 'All' || product.category === selectedCategory) &&
      product.title.toLowerCase().includes(search.trim().toLowerCase()),
  );
  function handleReset() {
    setSearch('');
    setSelectedCategory('All');
  }
  return (
    <div className="app-shell">
      <Header
        storeName="My Shop"
        totalProducts={filteredProducts.length}
        cartCount={cartCount}
      />
      <main className="container">
        <div className="shop-layout">
          <section>
            <CatalogFilters
              search={search}
              selectedCategory={selectedCategory}
              categories={categories}
              onSearchChange={setSearch}
              onCategoryChange={setSelectedCategory}
              onReset={handleReset}
            />
            <ProductList
              products={filteredProducts}
              onAddToCart={handleAddToCart}
            />
          </section>
          <CartPanel
            items={cart}
            onChangeQty={handleChangeQty}
            onRemove={handleRemoveFromCart}
            onClear={handleClearCart}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
