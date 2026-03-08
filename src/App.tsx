import { useState } from "react";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutSuccessPage from "./pages/CheckoutSuccessPage";
import ContactPage from "./pages/ContactPage";
import type { CartItem, Page, Product } from "./types";

function App() {
  const [page, setPage] = useState<Page>("home");
  const [productId, setProductId] = useState<string>("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const goHome = () => setPage("home");
  const goCart = () => setPage("cart");
  const goContact = () => setPage("contact");
  const goCheckoutSuccess = () => setPage("checkout-success");
  const openProduct = (id: string) => {
    setProductId(id);
    setPage("product");
  };

  const addItem = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const found = prev.find((i) => i.product.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeItem = (productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setCartItems([]);

  const itemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  let content;
  if (page === "home") {
    content = <HomePage onViewProduct={openProduct} />;
  } else if (page === "product") {
    content = (
      <ProductPage
        productId={productId}
        onBackHome={goHome}
        onGoCart={goCart}
        addItem={addItem}
        showToast={showToast}
      />
    );
  } else if (page === "cart") {
    content = (
      <CartPage
        onContinueShopping={goHome}
        onCheckout={goCheckoutSuccess}
        items={cartItems}
        removeItem={removeItem}
        updateQuantity={updateQuantity}
        showToast={showToast}
      />
    );
  } else if (page === "checkout-success") {
    content = <CheckoutSuccessPage onBackToShop={goHome} clearCart={clearCart} />;
  } else if (page === "contact") {
    content = <ContactPage />;
  } else {
    content = <HomePage onViewProduct={openProduct} />;
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      {toastMessage && (
        <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className="toast show" role="alert">
            <div className="toast-header bg-success text-white">
              <strong className="me-auto">Notification</strong>
            </div>
            <div className="toast-body">{toastMessage}</div>
          </div>
        </div>
      )}
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid px-3 px-md-4">
          <button
            type="button"
            className="navbar-brand btn btn-link text-decoration-none p-0 border-0 bg-transparent"
            onClick={goHome}
          >
            Online Shop
          </button>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link btn btn-link border-0 bg-transparent"
                  onClick={goHome}
                >
                  Home
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link btn btn-link border-0 bg-transparent"
                  onClick={goCart}
                >
                  Cart {itemCount > 0 && <span className="badge bg-primary">{itemCount}</span>}
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link btn btn-link border-0 bg-transparent"
                  onClick={goContact}
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container-fluid flex-grow-1 py-4 px-3 px-md-4">{content}</main>
    </div>
  );
}

export default App;
