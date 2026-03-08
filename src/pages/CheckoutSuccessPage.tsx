import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface CheckoutSuccessPageProps {
  clearCart: () => void;
}

export default function CheckoutSuccessPage({ clearCart }: CheckoutSuccessPageProps) {
  const navigate = useNavigate();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="text-center py-5">
      <div className="alert alert-success" role="alert">
        <h4 className="alert-heading">Thank you!</h4>
        <p>Your order has been placed successfully.</p>
      </div>
      <button type="button" className="btn btn-primary" onClick={() => navigate("/")}>
        Back to shop
      </button>
    </div>
  );
}
