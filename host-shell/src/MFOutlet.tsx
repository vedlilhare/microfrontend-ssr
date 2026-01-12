import { useEffect, useRef } from "react";

interface Props {
  mf: "products" | "users" | null;
}

export default function MFOutlet({ mf }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mf || !containerRef.current) return;

    // 🔑 Capture non-null element
    const container = containerRef.current;

    let cleanup: (() => void) | undefined;

    (async () => {
      if (mf === "products") {
        (window as any).__MF_HOST__ = true;
        const mod = await import("http://localhost:4001/client.js");
        cleanup = mod.mount(container);
      }

      if (mf === "users") {
        (window as any).__MF_HOST__ = true;
        const mod = await import("http://localhost:4002/client.js");
        cleanup = mod.mount(container);
      }
    })();

    return () => cleanup?.();
  }, [mf]);

  return <div ref={containerRef} />;
}
