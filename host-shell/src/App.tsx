import { StaticRouter } from "react-router";
import AppRoutes from "./routes";

export default function App({ url }: { url: string }) {
  const isHostRoute = url === "/";
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>Host Shell</title>
      </head>
      <body>
        <div id="root">
          <StaticRouter location={url}>
            <AppRoutes />
          </StaticRouter>
        </div>

      {/* 🔑 Load host client ONLY for host routes */}
      {isHostRoute && (
          <script type="module" src="/client.js"></script>
        )}
      </body>
    </html>
  );
}
