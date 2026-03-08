import { useEffect } from "react";

interface CheckoutSuccessPageProps {
  onBackToShop: () => void;
  clearCart: () => void;
}

export default function CheckoutSuccessPage({ onBackToShop, clearCart }: CheckoutSuccessPageProps) {
  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="text-center py-5">
      <div className="alert alert-success" role="alert">
        <h4 className="alert-heading">Thank you!</h4>
        <p>Your order has been placed successfully.</p>
      </div>
      <button type="button" className="btn btn-primary" onClick={onBackToShop}>
        Back to shop
      </button>
    </div>
  );
}
