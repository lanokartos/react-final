import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  storeName: string;
  cartCount: number;
}

export default function Header({ storeName, cartCount }: HeaderProps) {
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'shop-nav__link shop-nav__link--active' : 'shop-nav__link';
  return (
    <header className="shop-header">
      <div className="shop-header__inner">
        <Link className="product-card__link" to="/">
          <h1 className="shop-header__title">{storeName}</h1>
        </Link>
        <nav className="shop-nav">
          <NavLink className={getNavClass} to="/">Catalog</NavLink>
          <NavLink className={getNavClass} to="/cart">Cart</NavLink>
          <NavLink className={getNavClass} to="/login">Login</NavLink>
        </nav>
        <p className="shop-header__meta">Cart: {cartCount}</p>
      </div>
    </header>
  );
}
