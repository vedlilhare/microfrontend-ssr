import { Routes, Route } from "react-router";
import ProductPage from "./ProductPage";
import { Product } from "./store";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ProductPage />} />
    </Routes>
  );
}
