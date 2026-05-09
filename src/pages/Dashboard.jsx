import AdminLayout from "../../components/AdminLayout";

const Dashboard = () => {
  return (
    <AdminLayout>
      <h1>Admin Dashboard</h1>
      <p>Welcome to your control panel</p>
    </AdminLayout>
  );
};



//upgrade dashboard to show total products and orders


import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch("https://your-backend-url.onrender.com/api/admin/stats", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  if (!stats) return <p>Loading...</p>;

  const chartData = Object.keys(stats.monthlySales).map((month) => ({
    month,
    revenue: stats.monthlySales[month],
  }));

  return (
    <AdminLayout>
      <h1>Analytics Dashboard</h1>

      {/* SUMMARY CARDS */}
      <div style={{ display: "flex", gap: "20px" }}>
        <div>💰 Revenue: ${stats.totalRevenue}</div>
        <div>📦 Orders: {stats.totalOrders}</div>
        <div>👤 Users: {stats.totalUsers}</div>
      </div>

      {/* CHART */}
      <LineChart width={600} height={300} data={chartData}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <CartesianGrid stroke="#ccc" />
        <Line type="monotone" dataKey="revenue" />
      </LineChart>
    </AdminLayout>
  );
};

export default Dashboard;
export default Dashboard;