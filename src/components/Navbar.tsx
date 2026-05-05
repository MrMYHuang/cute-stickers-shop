import { useCart } from "../context/CartContext";

type NavbarProps = {
  onOpenCart: () => void;
};

export function Navbar({ onOpenCart }: NavbarProps) {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <a className="logo" href="#catalog" aria-label="CuteStickerShop home">
        <span aria-hidden="true">✨</span>
        CuteStickerShop
      </a>
      <button className="cart-button" type="button" onClick={onOpenCart}>
        <span aria-hidden="true">🛒</span>
        <span className="cart-label">Cart</span>
        <span className="cart-badge" aria-label={`${itemCount} items in cart`}>
          {itemCount}
        </span>
      </button>
    </header>
  );
}
