1. Застосунок представляє собою інтернет магазин товарів. Наявні можливості пошуку товарів, фільтрація за категоріями, взаємодія з кошиком, можливість логіну/розлогінення, а також замовлення товарів.
   Рівень: A (100)

2. Команда npm run dev запускає localhost на якому можна взаємодіяти із застосунком, перед запуском потрібно запустити npm install для встановлення пакетів, а також за потреби npm test, npm run lint, npm run format:check, npm run build.

3. https://react-final-amber.vercel.app/

4.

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

В пункті B CartContext та AuthContext були перероблені на Zustand, а useFetch на TanStack Query

5. Результат перевірки axe:
   Всі основні маршрути (також пройдено навігацією з клавіатури):

![Перевірка axe для каталогу](./Catalog.png)
![Перевірка axe для сторінки товару](./Products-id.png)
![Перевірка axe для кошика](./Cart.png)
![Перевірка axe для сторінки входу](./Login.png)
![Перевірка axe для оформлення замовлення](./Checkout.png)

Обгрунтування патерну: Використано патерн Compound Components(ProductCard та CartPanel), бо він дозволяє використати набір підкомпонентів, які мають локальний контекст і легко підставляються/міняються замість суцільного компоненту, де потрібно напряму йти в код для того, щоб поміняти місцями його частини чи редагувати.

Вимірювання в Profiler:
Введення 'phone123' у пошук:

- До: `Render: 42.7ms` (`CatalogPage` — `0.7ms`, `ProductList` + 24 `ProductCard` — `40.7ms`)
- Після (`useMemo` + `useCallback` + `React.memo`): `Render: 2ms` (`ProductList (Memo)` і 24 картки не рендеряться)

![React Profiler До](./before.png)
![React Profiler Після](./after.png)

6.

- Рівень E: Створено застосунок на Vite: використовуються компоненти й пропси, useState/useEffect, обробники подій, списки з ключами, керована форма; опубліковано на Vercel; у README дерево компонентів у Mermaid
- Рівень D: додана маршрутизація (React Router) з кількома маршрутами, один — з параметром; публічний REST API: список і сторінка деталей, стани завантаження, помилки й порожнього результату, модуль API, скасування запитів з браузера.
- Рівень C: додано спільний стан через useReducer і Context, власний хук, форма на React Hook Form + Zod, що надсилає запит на запис, перевірка axe пройдена без порушень, діаграма потоку даних у Mermaid
- Рівень B: перероблено useReducer та Context на Zustand та впроваджено патерн Compound Components(ProductCard та CartPanel)
- Рівень A: апі перероблено на TanStack Query замість власного коду запитів, використана мемоізація, підтверджена в React Profiler, тести на Vitest і React Testing Library, строгий TypeScript

7. AI використовувався для пояснення тем, пояснення помилок, показ незрозумілих тем на прикладах, які є схожими на фактичне застосування для розуміння того, як працює технологія, аналітика проекту і відповідне вказування на помилки і проблеми, допомагав із напиисанням CSS-стилів, а також можливі шляхи їх вирішення без фактичного розв'язку.
   Використовувався Antigravity/Gemini Hydrogen
