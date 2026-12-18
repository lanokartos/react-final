import { z } from 'zod';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';
import {
  submitOrder,
  type CreateOrderPayload,
  type OrderResponse,
} from '../api/orders';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter at least 2 characters'),
  email: z.email('Enter a valid email address'),
  phone: z.string().trim().min(10, 'Phone must be at least 10 digits'),
  address: z.string().trim().min(5, 'Enter your delivery address'),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [completedOrder, onCompletedOrder] = useState<{
    order: OrderResponse;
    customerName: string;
  } | null>(null);
  const [submitError, onSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name ?? '',
      email: user?.email ?? '',
      phone: '',
      address: '',
    },
  });

  async function onSubmit(values: CheckoutFormValues) {
    onSubmitError(null);
    const payload: CreateOrderPayload = {
      userId: user?.id ?? 1,
      products: items.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      })),
    };
    try {
      const createdOrder = await submitOrder(payload);
      onCompletedOrder({
        order: createdOrder,
        customerName: values.fullName,
      });
      clearCart();
    } catch (err) {
      onSubmitError(
        err instanceof Error ? err.message : 'Failed to submit order',
      );
    }
  }

  if (completedOrder !== null) {
    return (
      <div className="success-banner">
        <h1>Order placed!</h1>
        <p>
          Thank you, {completedOrder.customerName}. Order #
          {completedOrder.order.id} (${completedOrder.order.total.toFixed(2)})
        </p>
        <Link className="product-details__back" to="/">
          Back to catalog
        </Link>
      </div>
    );
  }
  if (items.length === 0) {
    return (
      <div className="status-box">
        <p>Your cart is empty.</p>
        <Link className="product-details__back" to="/">
          Go to catalog
        </Link>
      </div>
    );
  }
  return (
    <div className="checkout-layout">
      <section className="checkout-card">
        <h1 className="auth-card__title">Checkout</h1>
        <form
          className="form-stack"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div className="form-field">
            <label className="form-field__label" htmlFor="checkout-fullName">
              Full name
            </label>
            <input
              id="checkout-fullName"
              className="form-field__input"
              type="text"
              placeholder="Anna Petrenko"
              {...register('fullName')}
            />
            {errors.fullName && (
              <p className="form-error">{errors.fullName.message}</p>
            )}
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor="checkout-email">
              Email
            </label>
            <input
              id="checkout-email"
              className="form-field__input"
              type="email"
              placeholder="anna@gmail.com"
              {...register('email')}
            />
            {errors.email && (
              <p className="form-error">{errors.email.message}</p>
            )}
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor="checkout-phone">
              Phone
            </label>
            <input
              id="checkout-phone"
              className="form-field__input"
              type="tel"
              placeholder="+380991234567"
              {...register('phone')}
            />
            {errors.phone && (
              <p className="form-error">{errors.phone.message}</p>
            )}
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor="checkout-address">
              Delivery address
            </label>
            <input
              id="checkout-address"
              className="form-field__input"
              type="text"
              placeholder="Kyiv, Khreshchatyk 12"
              {...register('address')}
            />
            {errors.address && (
              <p className="form-error">{errors.address.message}</p>
            )}
          </div>

          {submitError && <p className="form-error">{submitError}</p>}

          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Placing order...' : 'Place order'}
          </button>
        </form>
      </section>

      <aside className="checkout-card">
        <h2 className="cart-panel__title">Order summary</h2>
        <ul className="cart-panel__list">
          {items.map((item) => (
            <li key={item.product.id} className="cart-item">
              <div className="cart-item__top">
                <span className="cart-item__title">
                  {item.product.title} × {item.quantity}
                </span>
                <span className="cart-item__price">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div className="cart-panel__total">
          <span>Total:</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </aside>
    </div>
  );
}
