1. Застосунок представляє собою інтернет магазин товарів. Наявні можливості пошуку товарів, фільтрація за категоріями, взаємодія з кошиком, можливість логіну/розлогінення, а також замовлення товарів.
   Рівень: A (100)

2. Команда npm run dev запускає localhost на якому можна взаємодіяти із застосунком, перед запуском потрібно запустити npm install для встановлення пакетів, а також за потреби npm test, npm run lint, npm run format:check, npm run build.

3. https://react-final-amber.vercel.app/

4.

## Дерево компонентів

```mermaid
flowchart TD
  App --> Header
  App --> Routes

  Routes -->|"/"| CatalogPage
  Routes -->|"/products/:id"| ProductDetailsPage
  Routes -->|"/cart"| CartPage
  Routes -->|"/login"| LoginPage
  Routes -->|"/checkout"| CheckoutPage
  Routes -->|"*"| NotFoundPage

  CatalogPage --> CatalogFilters
  CatalogPage --> ProductList
  ProductList -->|"N ×"| ProductCard
  ProductCard --> PC_Img["ProductCard.Image"]
  ProductCard --> PC_Body["ProductCard.Body"]
  PC_Body --> PC_Cat["ProductCard.Category"]
  PC_Body --> PC_Title["ProductCard.Title"]
  PC_Body --> PC_Desc["ProductCard.Description"]
  PC_Body --> PC_Footer["ProductCard.Footer"]
  PC_Footer --> PC_Price["ProductCard.Price"]
  PC_Footer --> PC_Add["ProductCard.AddButton"]

  CartPage --> CP_Cart["CartPanel"]
  CP_Cart --> CP_Cart_H["CartPanel.Header"]
  CP_Cart_H --> CP_Cart_Clr["CartPanel.ClearButton"]
  CP_Cart --> CP_Cart_Items["CartPanel.Items (editable)"]
  CP_Cart --> CP_Cart_F["CartPanel.Footer"]
  CP_Cart_F --> CP_Cart_Link["CartPanel.CheckoutLink"]
  CP_Cart_F --> CP_Cart_Tot["CartPanel.Total"]

  CheckoutPage --> CP_Check["CartPanel (Order summary)"]
  CP_Check --> CP_Check_H["CartPanel.Header"]
  CP_Check --> CP_Check_Items["CartPanel.Items (read-only)"]
  CP_Check --> CP_Check_Tot["CartPanel.Total"]
```

## Діаграма потоку даних

```mermaid
flowchart LR
  Dummy["DummyJSON REST API"] <--> ApiProd["src/api/products.ts"]
  ApiProd <--> TQ["TanStack Query Cache: products і products by id"]
  TQ -->|"useProducts (data, refetch)"| Catalog["CatalogPage"]
  TQ -->|"useProduct (data, refetch)"| Details["ProductDetailsPage"]

  Checkout["CheckoutPage (RHF + Zod)"] -->|"useMutation (submitOrder)"| ApiOrd["src/api/orders.ts"]
  ApiOrd -->|"POST /carts/add"| Dummy
  Checkout -->|"invalidateQueries('products')"| TQ

  Local["CatalogPage local state (search, selectedCategory)"] <-->|"props & callbacks"| Filters["CatalogFilters"]
  Local -->|"useDebounce + useMemo"| List["ProductList"]

  CartStore["Zustand: useCartStore (items)"] <-->|"persist: localStorage"| LS[("localStorage")]
  PC_Add["ProductCard.AddButton"] -->|"addToCart"| CartStore
  Details -->|"addToCart"| CartStore
  Checkout -->|"clearCart"| CartStore
  CartStore -->|"cartCount"| Header["Header"]
  CartStore -->|"items"| Checkout
  CartStore -->|"items, changeQty, removeFromCart, clearCart"| CartRoot["CartPanelRoot (CartPanelContext)"]
  CartRoot --> CartPage["CartPage & Checkout Order summary"]

  Users["src/data/users.ts"] --> AuthStore["Zustand: useAuthStore (user, error)"]
  AuthStore <-->|"persist (partialize: user)"| LS
  Login["LoginPage (RHF + Zod)"] -->|"login / logout"| AuthStore
  Header -->|"logout"| AuthStore
  AuthStore -->|"user"| Header
  AuthStore -->|"user, error"| Login
  AuthStore -->|"user"| Checkout
```

В пункті B CartContext та AuthContext були перероблені на Zustand, а useFetch на TanStack Query

5. Результат перевірки axe:
   Всі основні маршрути (також пройдено навігацією з клавіатури):

![Перевірка axe для каталогу](./Catalog.png)
![Перевірка axe для сторінки товару](./Products-id.png)
![Перевірка axe для кошика](./Cart.png)
![Перевірка axe для сторінки входу](./Login.png)
![Перевірка axe для оформлення замовлення](./Checkout.png)
![Перевірка axe для сторінки неіснуючого товару (404)](./productNotFound.png)
![Перевірка axe для сторінки 404](./pageNotFound.png)

Обгрунтування патерну: Використано патерн Compound Components
CartPanel: На /cart збирається повна версія із CartPanel.Header. CartPanel.ClearButton... На /checkout із цих же деталей збирається Order summary. Замість багатьох змінних, що визначали б що показувати кожна сторінка бере потрібні частини.
ProductCard: Збирається з ProductCard.Image, ProductCard.Body, де підкомпоненти беруть product з ProductCardContext, використано для заміни пропсів, бо легко змінити порядок блоків в картці без опису прямо в jsx.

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

7. AI використовувався для пояснення тем, пояснення помилок, показ незрозумілих тем на прикладах, які є схожими на фактичне застосування для розуміння того, як працює технологія, аналітика проекту і відповідне вказування на помилки і проблеми, допомагав із написанням CSS-стилів, а також можливі шляхи їх вирішення без фактичного розв'язку.
   Використовувався Antigravity/Gemini Hydrogen
