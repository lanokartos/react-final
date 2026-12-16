import Header from './components/Header';
import './App.css';
import { useState, useEffect } from 'react';
import type { CartItem, Product } from './types/shop';
import CatalogPage from './pages/CatalogPage';
import { Route, Routes } from 'react-router-dom';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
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

  return (
    <div className="app-shell">
      <Header storeName="My Shop" cartCount={cartCount} />
      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<CatalogPage onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/products/:id"
            element={<ProductDetailsPage onAddToCart={handleAddToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage
                items={cart}
                onChangeQty={handleChangeQty}
                onRemove={handleRemoveFromCart}
                onClear={handleClearCart}
              />
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
