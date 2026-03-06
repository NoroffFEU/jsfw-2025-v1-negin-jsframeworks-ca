import { useState, useEffect } from "react";
import { getProduct } from "../api";
import type { Product } from "../types";
import type { NavigateFn } from "../types";

interface ProductPageProps {
  productId: string;
  navigate: NavigateFn;
  addItem: (product: Product, quantity?: number) => void;
  showToast: (message: string) => void;
}

export default function ProductPage({ productId, navigate, addItem, showToast }: ProductPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;
    getProduct(productId)
      .then((p) => {
        setProduct(p);
        setError(null);
      })
      .catch(() => {
        setProduct(null);
        setError("Failed to load product. Please try again.");
      })
      .finally(() => setLoading(false));
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      showToast("Added to cart");
      navigate("cart");
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  if (!product) {
    return (
      <div className="text-center py-5">
        <p className={error ? "text-danger" : ""}>{error || "Product not found."}</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate("home")}>
          Back to home
        </button>
      </div>
    );
  }

  const hasDiscount = product.discountedPrice < product.price && product.price > 0;

  return (
    <div className="row">
      <div className="col-md-6">
        <img
          src={product.image.url || ""}
          className="img-fluid rounded"
          alt={product.image.alt || product.title}
        />
      </div>
      <div className="col-md-6">
        <h1>{product.title}</h1>
        <p className="text-muted">{product.description}</p>
        {product.rating > 0 && (
          <p className="text-warning mb-2">
            {"★".repeat(product.rating)}
            {"☆".repeat(5 - product.rating)} ({product.rating}/5)
          </p>
        )}
        <div className="mb-3">
          {hasDiscount ? (
            <>
              <span className="text-decoration-line-through text-muted me-2">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-success fw-bold fs-4">
                ${product.discountedPrice.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="fs-4">${product.price.toFixed(2)}</span>
          )}
        </div>
        {product.tags && product.tags.length > 0 && (
          <div className="mb-3">
            {product.tags.map((tag) => (
              <span key={tag} className="badge bg-secondary me-1">
                {tag}
              </span>
            ))}
          </div>
        )}
        <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
          Add to Cart
        </button>
        {product.reviews && product.reviews.length > 0 && (
          <div className="mt-5">
            <h5>Reviews</h5>
            <ul className="list-group">
              {product.reviews.map((r) => (
                <li key={r.id} className="list-group-item">
                  <strong>{r.username}</strong>{" "}
                  <span className="text-warning">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
