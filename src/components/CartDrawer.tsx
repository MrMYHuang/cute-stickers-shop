import { useCart } from "../context/CartContext";
import { StickerVisual } from "./StickerVisual";

type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
};

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const { decrementItem, incrementItem, items, removeItem, totalPrice } =
    useCart();

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "visible" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`cart-drawer ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <div className="drawer-header">
          <div>
            <p className="eyebrow">Your cart</p>
            <h2>Sticker treasures</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="empty-cart">
              <span aria-hidden="true">🧺</span>
              Your cart is waiting for cute stickers.
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                <StickerVisual id={item.id} label={item.name} size="small" />
                <div className="cart-item-info">
                  <strong>{item.name}</strong>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                  <div className="quantity-controls">
                    <button type="button" onClick={() => decrementItem(item.id)} aria-label={`Decrease ${item.name}`}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => incrementItem(item.id)} aria-label={`Increase ${item.name}`}>
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="remove-button"
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="total-row">
            <span>Total</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
          <button
            className="gradient-button full-width"
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
