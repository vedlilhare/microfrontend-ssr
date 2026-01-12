import AppRoutes from "./routes";
import { User } from "./store";
import { StaticRouter } from "react-router";

interface Props {
  url: string;
  users: User[];
}

export default function App({ url, users }: Props) {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>Users MF</title>
      </head>
      <body>
        <div id="root">
          <StaticRouter location={url}>
            <AppRoutes />
          </StaticRouter>
        </div>

           {/* 🔑 Standalone mode ONLY */}
           <script type="module" src="/client.js"></script>
     
      </body>
    </html>
  );
}
