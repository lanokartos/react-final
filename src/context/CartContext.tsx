import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import type { CartItem, Product } from '../types/shop';

type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'CHANGE_QTY'; payload: { productId: number; delta: number } }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'CLEAR_CART' };

interface CartContextValue {
  items: CartItem[];
  cartCount: number;
  totalPrice: number;
  addToCart: (product: Product) => void;
  changeQty: (productId: number, delta: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = 'Cart';

function getInitialCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved) as CartItem[];
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const item = state.find((item) => item.product.id === action.payload.id);
      if (item) {
        return state.map((item) =>
          item.product.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...state, { product: action.payload, quantity: 1 }];
      }
    }
    case 'CHANGE_QTY': {
      return state
        .map((item) =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: item.quantity + action.payload.delta }
            : item,
        )
        .filter((item) => item.quantity > 0);
    }
    case 'REMOVE_ITEM': {
      return state.filter((item) => item.product.id !== action.payload);
    }
    case 'CLEAR_CART': {
      return [];
    }
    default:
      return state;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, getInitialCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  function addToCart(product: Product) {
    dispatch({ type: 'ADD_ITEM', payload: product })
  }
  function changeQty(productId: number, delta: number) {
    dispatch({ type: 'CHANGE_QTY', payload: { productId, delta } })
  }
  function removeFromCart(productId: number) {
    dispatch({ type: 'REMOVE_ITEM', payload: productId })
  }
  function clearCart() {
    dispatch({ type: 'CLEAR_CART', })
  }

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        totalPrice,
        addToCart,
        changeQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if(!context){
    throw new Error("useCart must be used within CartProvider")
  } else {
    return context;
  }
}
