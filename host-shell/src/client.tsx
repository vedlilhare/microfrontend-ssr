import { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import AppRoutes from "./routes";

const path = window.location.pathname;

// 🔑 Only hydrate HOST-owned routes
if (path === "/") {
  hydrateRoot(
    document.getElementById("root")!,
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
