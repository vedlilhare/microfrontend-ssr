import { User } from "./store";

interface Props {
  users: User[];
}

export default function UserPage({ users }: Props) {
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
