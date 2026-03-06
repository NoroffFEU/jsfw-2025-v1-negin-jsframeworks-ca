# Online Shop – JavaScript Frameworks Course Assignment

A responsive online shop built with React and TypeScript. It fetches products from the Noroff API, supports search and sort, shopping cart, checkout, and a validated contact form.

## Tech Stack

- **React** (Vite) with **TypeScript**
- **Bootstrap 5** for layout and components
- **Fetch API** for GET /online-shop and GET /online-shop/:id (per Noroff API documentation)

## Project Structure

```
src/
  api.ts           – API functions (getProducts, getProduct)
  types.ts         – TypeScript interfaces (Product, CartItem, Page, NavigateFn)
  App.tsx          – Root component: page state, cart state, navigation, toasts
  main.tsx         – Entry point
  index.css        – Global styles
  components/
    Layout.tsx     – Navbar (Home, Cart, Contact), toast, main content area
  pages/
    HomePage.tsx   – Product grid, search, sort, loading/error UI
    ProductPage.tsx – Product details, add to cart, reviews, tags
    CartPage.tsx   – Cart list, quantity, remove, total, checkout
    CheckoutSuccessPage.tsx – Confirmation message, clears cart
    ContactPage.tsx – Contact form with validation
```

## How to Run

1. Install dependencies: `npm install`
2. Start dev server: `npm run dev`
3. Open the URL shown (e.g. http://localhost:5173)


## Assignment Requirements Checklist

- **Fetch and display products**: GET /online-shop; each product shows image, title, price (original + discounted with strike-through), rating, discount sticker when applicable; grid layout.
- **Product details**: GET /online-shop/:id; title, description, price, image, reviews, tags; Add to Cart with toast notification.
- **Search and sort**: Search bar on homepage; results filter as you type; sort by name, price (low/high), rating; click product to open detail page.
- **Shopping cart**: Cart state in App (prop drilling); item count in header; cart page with title, price, adjustable quantity, remove (with toast), total, Checkout button.
- **Checkout success**: After Checkout, success page with confirmation and cart cleared.
- **Contact page**: Form with validation (Full Name min 3, Subject min 3, Email format, Message min 10); error messages shown.
- **Responsive**: Bootstrap grid and components; layout works on desktop, tablet, mobile.
- **TypeScript**: Strict mode; interfaces for API data, components, and state.
- **API and errors**: Loading states on product list and product detail; error message and retry when fetch fails.

## Hosting

The app can be deployed to Vercel, Netlify, or similar (build command: `npm run build`, output: `dist`).
