import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("https://your-backend-url.onrender.com/api/orders", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  const markDelivered = async (id) => {
    await fetch(`https://your-backend-url.onrender.com/api/orders/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ isDelivered: true }),
    });
  };

  return (
    <AdminLayout>
      <h1>Orders</h1>

      {orders.map(order => (
        <div key={order._id} style={{ borderBottom: "1px solid #ccc" }}>
          <p>User: {order.user?.email}</p>
          <p>Total: ${order.totalPrice}</p>
          <p>Paid: {order.isPaid ? "Yes" : "No"}</p>
          <p>Delivered: {order.isDelivered ? "Yes" : "No"}</p>

          <button onClick={() => markDelivered(order._id)}>
            Mark Delivered
          </button>
        </div>
      ))}
    </AdminLayout>
  );
};

export default Orders;