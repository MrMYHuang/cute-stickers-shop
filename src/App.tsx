import { useState } from "react";
import { CartDrawer } from "./components/CartDrawer";
import { Navbar } from "./components/Navbar";
import { SuccessModal } from "./components/SuccessModal";
import { useCart } from "./context/CartContext";
import { CatalogPage } from "./pages/CatalogPage";
import { CheckoutPage } from "./pages/CheckoutPage";

type Page = "catalog" | "checkout";

function App() {
  const [page, setPage] = useState<Page>("catalog");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { clearCart } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setPage("checkout");
  };

  const handlePaymentSuccess = () => {
    clearCart();
    setShowSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowSuccess(false);
    setPage("catalog");
  };

  return (
    <div className="app-shell">
      <div className="background-sparkles" aria-hidden="true" />
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      {page === "catalog" ? (
        <CatalogPage />
      ) : (
        <CheckoutPage
          onBackToCatalog={() => setPage("catalog")}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
      <SuccessModal isOpen={showSuccess} onClose={handleCloseSuccess} />
    </div>
  );
}

export default App;
