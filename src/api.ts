import type { Product } from "./types";

const BASE_URL = "https://v2.api.noroff.dev/online-shop";

function getData<T>(json: unknown): T {
  if (json && typeof json === "object" && "data" in json) {
    return (json as { data: T }).data;
  }
  return json as T;
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to load products");
  const json: unknown = await res.json();
  const data = getData<Product[]>(json);
  return Array.isArray(data) ? data : [];
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to load product");
  const json: unknown = await res.json();
  return getData<Product>(json);
}
