export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating?: number;
  brand?: string;
  stock?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
