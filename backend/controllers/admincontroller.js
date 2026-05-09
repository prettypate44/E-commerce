import Order from "../models/Order.js";
import User from "../models/User.js";

export const getDashboardStats = async (req, res) => {
  try {
    const orders = await Order.find();
    const users = await User.countDocuments();

    const totalRevenue = orders.reduce(
      (acc, order) => acc + order.totalPrice,
      0
    );

    const totalOrders = orders.length;

    // Monthly sales
    const monthlySales = {};

    orders.forEach((order) => {
      const month = new Date(order.createdAt).toLocaleString("default", {
        month: "short",
      });

      monthlySales[month] =
        (monthlySales[month] || 0) + order.totalPrice;
    });

    res.json({
      totalRevenue,
      totalOrders,
      totalUsers: users,
      monthlySales,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

