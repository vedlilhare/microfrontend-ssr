import express from "express";
import path from "path";

const app = express();
app.use(express.static("dist"));

app.get("/products", async (req, res) => {
  const productsMF = await import(
    path.resolve(__dirname, "../../products-mf/dist/ssr.cjs")
  );

  await productsMF.render("/", res);
});

app.get("/users", async (req, res) => {
  const usersMF = await import(
    path.resolve(__dirname, "../../users-mf/dist/ssr.cjs")
  );

  await usersMF.render("/", res);
});

app.get(/.*/, async (req, res) => {
  const { renderToPipeableStream } = await import("react-dom/server");
  const App = (await import("./App")).default;

  const stream = renderToPipeableStream(
    <App url={req.url} />,
    {
      onShellReady() {
        res.setHeader("Content-Type", "text/html");
        stream.pipe(res);
      }
    }
  );
});

app.listen(4000, () =>
  console.log("🟢 host-shell running on http://localhost:4000")
);
