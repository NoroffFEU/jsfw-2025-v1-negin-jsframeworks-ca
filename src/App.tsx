import { useState } from "react";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutSuccessPage from "./pages/CheckoutSuccessPage";
import ContactPage from "./pages/ContactPage";
import type { CartItem, NavigateFn, Page, Product } from "./types";

function App() {
  const [page, setPage] = useState<Page>("home");
  const [productId, setProductId] = useState<string>("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const navigate: NavigateFn = (p, id) => {
    setPage(p);
    if (p === "product" && id) setProductId(id);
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
    content = <HomePage navigate={navigate} />;
  } else if (page === "product") {
    content = (
      <ProductPage
        productId={productId}
        navigate={navigate}
        addItem={addItem}
        showToast={showToast}
      />
    );
  } else if (page === "cart") {
    content = (
      <CartPage
        navigate={navigate}
        items={cartItems}
        removeItem={removeItem}
        updateQuantity={updateQuantity}
        showToast={showToast}
      />
    );
  } else if (page === "checkout-success") {
    content = <CheckoutSuccessPage navigate={navigate} clearCart={clearCart} />;
  } else if (page === "contact") {
    content = <ContactPage />;
  } else {
    content = <HomePage navigate={navigate} />;
  }

  return (
    <Layout navigate={navigate} itemCount={itemCount} toastMessage={toastMessage}>
      {content}
    </Layout>
  );
}

export default App;
