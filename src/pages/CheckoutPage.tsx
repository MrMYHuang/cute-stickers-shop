import { type FormEvent, useState } from "react";
import { useCart } from "../context/CartContext";

type CheckoutPageProps = {
  onBackToCatalog: () => void;
  onPaymentSuccess: () => void;
};

export function CheckoutPage({
  onBackToCatalog,
  onPaymentSuccess,
}: CheckoutPageProps) {
  const { items, totalPrice } = useCart();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      onPaymentSuccess();
    }, 1400);
  };

  return (
    <main className="page checkout-page fade-in">
      <button className="text-button" type="button" onClick={onBackToCatalog}>
        ← Back to stickers
      </button>

      <section className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <span className="eyebrow">Mock checkout</span>
          <h1>Payment details</h1>

          <label>
            Name
            <input type="text" name="name" placeholder="Mimi Sparkle" required />
          </label>
          <label>
            Email
            <input type="email" name="email" placeholder="mimi@example.com" required />
          </label>
          <label>
            Card Number
            <input
              type="text"
              name="card"
              placeholder="4242 4242 4242 4242"
              inputMode="numeric"
              required
            />
          </label>

          <div className="checkout-row">
            <label>
              Expiry Date
              <input type="text" name="expiry" placeholder="08/30" required />
            </label>
            <label>
              CVV
              <input type="password" name="cvv" placeholder="123" required />
            </label>
          </div>

          <button className="gradient-button full-width" type="submit" disabled={isLoading || items.length === 0}>
            {isLoading ? <span className="loader" aria-label="Processing payment" /> : "Pay Now"}
          </button>
        </form>

        <aside className="order-summary">
          <span className="eyebrow">Order summary</span>
          <h2>{items.length} sticker picks</h2>
          <div className="summary-list">
            {items.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              items.map((item) => (
                <div className="summary-item" key={item.id}>
                  <span>{item.name} × {item.quantity}</span>
                  <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                </div>
              ))
            )}
          </div>
          <div className="total-row">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
        </aside>
      </section>
    </main>
  );
}
