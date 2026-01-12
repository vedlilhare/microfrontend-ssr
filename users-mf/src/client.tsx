import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";

let root: any;

export function mount(el: HTMLElement) {
  console.log("🔥 users-mf mount called", el);
  root = createRoot(el);

  root.render(
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );

  return () => root.unmount();
}

/* 🔑 Standalone-only auto mount */
if (
  !((window as any).__MF_HOST__) &&
  document.getElementById("root")
) {
  mount(document.getElementById("root")!);
}
