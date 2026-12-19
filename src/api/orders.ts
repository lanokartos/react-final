export interface OrderProductInput {
  id: number;
  quantity: number;
}

export interface CreateOrderPayload {
  userId: number;
  products: OrderProductInput[];
}

export interface OrderResponse {
  id: number;
  total: number;
  discountedTotal: number;
  totalProducts: number;
  totalQuantity: number;
}

export async function submitOrder(payload: CreateOrderPayload) {
  const response = await fetch('https://dummyjson.com/carts/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = (await response.json()) as OrderResponse;
  return data;
}
