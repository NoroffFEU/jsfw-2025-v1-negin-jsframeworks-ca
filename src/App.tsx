import { useState } from "react";
import Layout from "./components/Layout";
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
    <Layout
      onGoHome={goHome}
      onGoCart={goCart}
      onGoContact={goContact}
      itemCount={itemCount}
      toastMessage={toastMessage}
    >
      {content}
    </Layout>
  );
}

export default App;
