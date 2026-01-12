import { getProducts } from "./store";

export async function loadProducts() {
  return getProducts();
}
