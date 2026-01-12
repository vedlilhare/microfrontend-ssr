import { useState } from "react";
import MFOutlet from "./MFOutlet";
import Home from "./pages/Home";
import Nav from "./Nav";

export default function AppRoutes() {
  const [mf, setMf] = useState<"products" | "users" | null>(null);

  return (
    <>
      <Nav
        onHome={() => setMf(null)}
        onProducts={() => setMf("products")}
        onUsers={() => setMf("users")}
      />

      {mf === null && <Home />}
      {mf !== null && <MFOutlet mf={mf} />}
    </>
  );
}
