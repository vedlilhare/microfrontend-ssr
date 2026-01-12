import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";

let root: any;

export function mount(el: HTMLElement) {
  root = createRoot(el);

  root.render(
    <BrowserRouter>
      <AppRoutes users={[]} />
    </BrowserRouter>
  );

  return () => root.unmount();
}
