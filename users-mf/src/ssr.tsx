import { renderToPipeableStream } from "react-dom/server";
import App from "./App";
import { loadUsers } from "./UserSSR";

export async function render(url: string, res: any) {
  const users = await loadUsers();

  const stream = renderToPipeableStream(
    <App url={url} users={users} />,
    {
      onShellReady() {
        res.setHeader("Content-Type", "text/html");
        stream.pipe(res);
      }
    }
  );
}
