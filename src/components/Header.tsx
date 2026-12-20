import { Link, NavLink } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';

interface HeaderProps {
  storeName: string;
}

export default function Header({ storeName }: HeaderProps) {
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'shop-nav__link shop-nav__link--active' : 'shop-nav__link';
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="shop-header">
      <div className="shop-header__inner">
        <Link className="product-card__link" to="/">
          <h1 className="shop-header__title">{storeName}</h1>
        </Link>
        <nav className="shop-nav">
          <NavLink className={getNavClass} to="/">
            Catalog
          </NavLink>
          <NavLink className={getNavClass} to="/cart">
            Cart
          </NavLink>
          {user === null ? (
            <NavLink className={getNavClass} to="/login">
              Login
            </NavLink>
          ) : (
            <div className="header-user">
              <span>Hi, {user.name}</span>
              <button type="button" className="btn-secondary" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </nav>
        <p className="shop-header__meta">Cart: {cartCount}</p>
      </div>
    </header>
  );
}
