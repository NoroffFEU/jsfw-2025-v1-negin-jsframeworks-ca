import type { Product } from "./types";

const BASE_URL = "https://v2.api.noroff.dev/online-shop";

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to load products");
  const json: { data: Product[] } = await res.json();
  return json.data;
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to load product");
  const json: { data: Product } = await res.json();
  return json.data;
}
