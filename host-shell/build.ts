import esbuild from "esbuild";

/* SERVER */
await esbuild.build({
  entryPoints: ["src/server.tsx"],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node20",
  outfile: "dist/server.cjs",
    // 🔑 CRITICAL: leave MF imports unresolved
    external: [
     "express"
    ],
  loader: {
    ".ts": "ts",
    ".tsx": "tsx"
  }
});

/* CLIENT */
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

console.log("✅ host-shell build complete");
