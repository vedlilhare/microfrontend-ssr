interface Props {
    onHome: () => void;
    onProducts: () => void;
    onUsers: () => void;
  }
  
  export default function Nav({
    onHome,
    onProducts,
    onUsers,
  }: Props) {
    return (
      <nav style={{ display: "flex", gap: 16 }}>
        <button onClick={onHome}>Home</button>
        <button onClick={onProducts}>Products</button>
        <button onClick={onUsers}>Users</button>
      </nav>
    );
  }
  