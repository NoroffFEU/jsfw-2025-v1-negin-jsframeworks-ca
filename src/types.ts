export interface Review {
  id: string;
  username: string;
  rating: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  discountedPrice: number;
  imageUrl: string;
  rating: number;
  tags: string[];
  reviews: Review[];
  image: {
    url: string;
    alt: string;
  }
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Page =
  | "home"
  | "product"
  | "cart"
  | "checkout-success"
  | "contact";

export type NavigateFn = (page: Page, productId?: string) => void;
