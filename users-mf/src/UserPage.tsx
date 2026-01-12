import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}
interface Props {
  users: User[];
}

export default function UserPage() {

  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // Simulated API / service
    setUsers([
      { id: 1, name: "Alice Johnson", email: "alice@test.com" },
      { id: 2, name: "Bob Smith", email: "bob@test.com" },
      { id: 3, name: "Charlie Brown", email: "charlie@test.com" }
    ]);
  }, []);
  return (
    <div style={{ padding: 40 }}>
      <h2>👤 Users</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
        {users.map(user => (
          <div key={user.id} style={cardStyle}>
            <h4>{user.name}</h4>
            <p>{user.email}</p>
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
