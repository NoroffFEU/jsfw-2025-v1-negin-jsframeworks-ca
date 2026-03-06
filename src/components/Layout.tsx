import type { ReactNode } from "react";
import type { NavigateFn } from "../types";

interface LayoutProps {
  navigate: NavigateFn;
  itemCount: number;
  toastMessage: string | null;
  children: ReactNode;
}

export default function Layout({ navigate, itemCount, toastMessage, children }: LayoutProps) {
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
            onClick={() => navigate("home")}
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
                  onClick={() => navigate("home")}
                >
                  Home
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link btn btn-link border-0 bg-transparent"
                  onClick={() => navigate("cart")}
                >
                  Cart {itemCount > 0 && <span className="badge bg-primary">{itemCount}</span>}
                </button>
              </li>
              <li className="nav-item">
                <button
                  type="button"
                  className="nav-link btn btn-link border-0 bg-transparent"
                  onClick={() => navigate("contact")}
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container-fluid flex-grow-1 py-4 px-3 px-md-4">
        {children}
      </main>
    </div>
  );
}
