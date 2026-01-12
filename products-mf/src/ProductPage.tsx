import { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
}
export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // simulate API / shared service
    setProducts([
      { id: 1, name: "Laptop", price: 1200 },
      { id: 2, name: "Phone", price: 800 },
      { id: 3, name: "Headphones", price: 300 }
    ]);
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>🛍 Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20
        }}
      >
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
