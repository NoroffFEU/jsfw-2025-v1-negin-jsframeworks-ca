import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../api";
import type { Product } from "../types";

export default function HomePage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<string>("title");

  const loadProducts = () => {
    setLoading(true);
    setError(null);
    getProducts()
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => {
        setProducts([]);
        setError("Failed to load products. Please try again.");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch(() => {
        setProducts([]);
        setError("Failed to load products. Please try again.");
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = (products ?? []).filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "title") return a.title.localeCompare(b.title);
    if (sortBy === "price-low") return a.discountedPrice - b.discountedPrice;
    if (sortBy === "price-high") return b.discountedPrice - a.discountedPrice;
    if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  const hasDiscount = (p: Product) => p.discountedPrice < p.price && p.price > 0;
  const discountPercent = (p: Product) =>
    Math.round(((p.price - p.discountedPrice) / p.price) * 100);

  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-5">
        <p className="text-danger">{error}</p>
        <button type="button" className="btn btn-primary" onClick={loadProducts}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-4">Products</h1>
      <div className="row mb-4">
        <div className="col-md-6">
          <label className="form-label">Search</label>
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label">Sort by</label>
          <select
            className="form-select"
            style={{ fontSize: "1.1rem", padding: "0.6rem" }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="title">Name</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>
      {search && (
        <div className="mb-3">
          <small className="text-muted">
            Showing {sorted.length} result{sorted.length !== 1 ? "s" : ""} for "{search}"
          </small>
        </div>
      )}
      <div className="row g-4 justify-content-center">
        {sorted.map((product) => (
          <div
            key={product.id}
            className={
              sorted.length === 1
                ? "col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 mx-auto"
                : "col-12 col-sm-6 col-lg-4"
            }
          >
            <div className="card h-100 position-relative">
              {hasDiscount(product) && (
                <span
                  className="position-absolute top-0 end-0 badge bg-danger m-2"
                  style={{ fontSize: "0.9rem" }}
                >
                  -{discountPercent(product)}%
                </span>
              )}
              <img
                src={product.image.url || ""}
                className="card-img-top"
                alt={product.image.alt || product.title}
                style={{ height: "200px", objectFit: "contain", backgroundColor: "#f8f9fa" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.title}</h5>
                <div className="mb-2">
                  {product.rating > 0 && (
                    <span className="text-warning">
                      {"★".repeat(product.rating)}
                      {"☆".repeat(5 - product.rating)}
                    </span>
                  )}
                </div>
                <div className="mt-auto">
                  {hasDiscount(product) ? (
                    <>
                      <span className="text-decoration-line-through text-muted me-2">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-success fw-bold">
                        ${product.discountedPrice.toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span>${product.price.toFixed(2)}</span>
                  )}
                </div>
                <button
                  type="button"
                  className="btn btn-primary mt-2"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  View details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {sorted.length === 0 && (
        <p className="text-center text-muted py-5">No products found.</p>
      )}
    </div>
  );
}
