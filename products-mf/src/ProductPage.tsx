import { Product } from "./store";

interface Props {
  products: Product[];
}

export default function ProductPage({ products }: Props) {
  return (
    <div style={{ padding: 40 }}>
      <h2>🛍 Products</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {products.map(p => (
          <div key={p.id} style={cardStyle}>
            <h4>{p.name}</h4>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: 20,
  borderRadius: 12
};
