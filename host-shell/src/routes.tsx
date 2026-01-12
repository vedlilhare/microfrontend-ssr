import { useState } from "react";
import Nav from "./Nav";
import Home from "./pages/Home";
import MFOutlet from "./MFOutlet";

export default function AppRoutes() {
  const [mf, setMf] = useState<"products" | "users" | null>(null);
  console.log("Host Nav rendered");
  return (
    <div>
      {/* 🔑 ALWAYS RENDER HOST NAV */}
      <Nav
        onHome={() => setMf(null)}
        onProducts={() => setMf("products")}
        onUsers={() => setMf("users")}
      />

      {/* 🔑 ONLY CONTENT SWITCHES */}
      <main style={{ padding: 24 }}>
        {mf === null && <Home />}
        {mf !== null && <MFOutlet mf={mf} />}
      </main>
    </div>
  );
}
