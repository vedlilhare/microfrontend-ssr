import express from "express";
import { renderToPipeableStream } from "react-dom/server";
import App from "./App";
import { loadUsers } from "./UserSSR";
import { render } from "./ssr";

const app = express();
// 🔑 CORS for federation
app.use((_, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// 🔑 Serve client.js
app.use(express.static("dist"));

app.get(/.*/, async (req, res) => {
  await render("/", res);
});

app.listen(4002, () =>
  console.log("🟢 users-mf running on http://localhost:4002")
);
