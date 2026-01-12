import esbuild from "esbuild";

/* =========================
   SSR CONTRACT (for host)
   ========================= */
await esbuild.build({
  entryPoints: ["src/ssr.tsx"],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node20",
  outfile: "dist/ssr.cjs", 
  external: ["express"],
  loader: {
    ".ts": "ts",
    ".tsx": "tsx"
  }
});

/* =========================
   STANDALONE SERVER
   ========================= */
   await esbuild.build({
    entryPoints: ["src/server.tsx"],
    bundle: true,
    platform: "node",
    format: "cjs",
    target: "node20",
    outfile: "dist/server.cjs",
    external: ["express"],
    loader: {
      ".ts": "ts",
      ".tsx": "tsx"
    }
  });

/* CLIENT BUILD */
await esbuild.build({
  entryPoints: ["src/client.tsx"],
  bundle: true,
  platform: "browser",
  format: "esm",
  target: "es2020",
  outfile: "dist/client.js",
  loader: {
    ".ts": "ts",
    ".tsx": "tsx"
  }
});

console.log("✅ products-mf build complete");
