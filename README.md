## Level E Diagram

```mermaid
flowchart TD
App -->|"storeName, totalProducts, cartCount"| Header
App -->|"products, onAddToCart"| ProductList
App -->|"items, onChangeQty, onRemove, onClear"| CartPanel
App -->|"search, selectedCategory, categories, onSearchChange, onCategoryChange, onReset"| CatalogFilters
ProductList -->|"product, onAddToCart"| ProductCard
```

## Level C Diagram (Data Flow)

```mermaid
flowchart LR
  Dummy["DummyJSON REST API"] <--> Api["src/api/products.ts & orders.ts"]
  Api --> UseFetch["useFetch"]
  UseFetch --> Catalog["CatalogPage"]
  UseFetch --> Details["ProductDetailsPage"]

  Filters["CatalogFilters"] --> Catalog
  Catalog --> UseDebounce["useDebounce"] --> List["ProductList"]

  ProductCard["ProductCard"] --> UseCart["useCart()"]
  CartPanel["CartPanel"] --> UseCart
  UseCart --> CartCtx["CartContext (useReducer)"]
  CartCtx <--> LS["localStorage"]
  CartCtx --> Header["Header"]
  CartCtx --> CartPage["CartPage"]
  CartCtx --> Checkout["CheckoutPage (RHF + Zod)"]

  Users["src/data/users.ts"] --> AuthCtx["AuthContext (useReducer)"]
  AuthCtx <--> LS
  AuthCtx --> Header
  AuthCtx --> Login["LoginPage"]
  AuthCtx --> Checkout

  Checkout -->|"POST order"| Api
```

### level B

Використано патерн Compoind Components, бо він дозволяє використати набір підкомпонентів, які мають локальний контекст і легко підставляються/міняються замість суцільного компоненту, де потрібно напряму йти в код для того, щоб поміняти місцями його частини чи редагувати.
