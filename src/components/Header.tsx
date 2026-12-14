interface HeaderProps {
  storeName: string;
  totalProducts: number;
  cartCount: number;
}

export default function Header({
  storeName,
  totalProducts,
  cartCount,
}: HeaderProps) {
  return (
    <header className="shop-header">
      <div className="shop-header__inner">
        <h1 className="shop-header__title">{storeName}</h1>
        <p className="shop-header__meta">
          Products: {totalProducts} | Cart: {cartCount}
        </p>
      </div>
    </header>
  );
}
