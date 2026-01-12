import express from "express";
import path from "path";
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

app.listen(4001, () =>
  console.log("🟢 products-mf running on http://localhost:4001")
);
