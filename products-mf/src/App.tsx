import AppRoutes from "./routes";
import { Product } from "./store";
import { StaticRouter } from "react-router";

interface Props {
  url: string;
  products: Product[];
}

export default function App({ url, products }: Props) {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>Products MF</title>
      </head>
      <body>
        <div id="root">
          <StaticRouter location={url}>
            <AppRoutes products={products} />
          </StaticRouter>
        </div>

        <script
          dangerouslySetInnerHTML={{
            __html: `window.__PRODUCTS__ = ${JSON.stringify(products)}`
          }}
        />

        
      </body>
    </html>
  );
}
