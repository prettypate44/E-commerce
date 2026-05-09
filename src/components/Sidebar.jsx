import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ width: "200px", background: "#111", color: "#fff", minHeight: "100vh", padding: "20px" }}>
      <h3>Admin</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/admin" style={{ color: "#fff" }}>Dashboard</Link></li>
        <li><Link to="/admin/products" style={{ color: "#fff" }}>Products</Link></li>
        <li><Link to="/admin/orders" style={{ color: "#fff" }}>Orders</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ width: "200px", background: "#111", color: "#fff", minHeight: "100vh", padding: "20px" }}>
      <h3>Admin</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li><Link to="/admin" style={{ color: "#fff" }}>Dashboard</Link></li>
        <li><Link to="/admin/products" style={{ color: "#fff" }}>Products</Link></li>
        <li><Link to="/admin/orders" style={{ color: "#fff" }}>Orders</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;