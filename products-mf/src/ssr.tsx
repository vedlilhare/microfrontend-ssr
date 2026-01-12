import { renderToPipeableStream } from "react-dom/server";
import App from "./App";
import { loadProducts } from "./ProductSSR";

export async function render(url: string, res: any) {
  const products = await loadProducts();

  const stream = renderToPipeableStream(
    <App url={url} products={products} />,
    {
      onShellReady() {
        res.setHeader("Content-Type", "text/html");
        stream.pipe(res);
      }
    }
  );
}
