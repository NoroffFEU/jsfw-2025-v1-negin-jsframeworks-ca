import type { CartItem } from "../types";
import type { NavigateFn } from "../types";

interface CartPageProps {
  navigate: NavigateFn;
  items: CartItem[];
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  showToast: (message: string) => void;
}

export default function CartPage({
  navigate,
  items,
  removeItem,
  updateQuantity,
  showToast,
}: CartPageProps) {

  const total = items.reduce(
    (sum, i) => sum + i.product.discountedPrice * i.quantity,
    0
  );

  const handleCheckout = () => {
    navigate("checkout-success");
  };

  const handleRemove = (id: string) => {
    removeItem(id);
    showToast("Item removed from cart");
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-5">
        <h4>Your cart is empty</h4>
        <button type="button" className="btn btn-primary mt-3" onClick={() => navigate("home")}>
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4">Shopping Cart</h1>
      <div className="d-block d-md-none">
        {items.map((item) => (
          <div key={item.product.id} className="card mb-3">
            <div className="card-body">
              <h6 className="card-title">{item.product.title}</h6>
              <p className="mb-2 text-muted">${item.product.discountedPrice.toFixed(2)} each</p>
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                <div className="input-group input-group-sm" style={{ width: "120px" }}>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <input
                    type="text"
                    className="form-control text-center"
                    value={item.quantity}
                    readOnly
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <span className="fw-bold">${(item.product.discountedPrice * item.quantity).toFixed(2)}</span>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleRemove(item.product.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="table-responsive d-none d-md-block">
        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.product.id}>
                <td>{item.product.title}</td>
                <td>${item.product.discountedPrice.toFixed(2)}</td>
                <td>
                  <div className="input-group input-group-sm" style={{ width: "120px" }}>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      type="text"
                      className="form-control text-center"
                      value={item.quantity}
                      readOnly
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>
                  ${(item.product.discountedPrice * item.quantity).toFixed(2)}
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleRemove(item.product.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-stretch align-items-md-center gap-3 mt-4">
        <button type="button" className="btn btn-outline-primary" onClick={() => navigate("home")}>
          Continue shopping
        </button>
        <div className="d-flex flex-column flex-sm-row align-items-center gap-2">
          <strong>Total: ${total.toFixed(2)}</strong>
          <button className="btn btn-primary" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
