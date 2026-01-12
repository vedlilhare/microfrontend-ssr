import { Routes, Route } from "react-router";
import ProductPage from "./ProductPage";
import { Product } from "./store";

export default function AppRoutes({ products }: { products: Product[] }) {
  return (
    <Routes>
      <Route path="/" element={<ProductPage products={products} />} />
    </Routes>
  );
}
