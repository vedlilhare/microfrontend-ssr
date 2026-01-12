import { Link } from "react-router";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header style={headerStyle}>
        <h3>🧩 Microfrontend Host</h3>
        <nav style={{ display: "flex", gap: 16 }}>
  {/* Host-owned route → client navigation */}
  <Link to="/">Home</Link>

  {/* MF-owned routes → full page navigation */}
  <a href="/products">Products</a>
  <a href="/users">Users</a>
</nav>
      </header>

      <main style={{ padding: 40 }}>{children}</main>
    </div>
  );
}

const headerStyle: React.CSSProperties = {
  padding: 20,
  borderBottom: "1px solid #ddd",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};
