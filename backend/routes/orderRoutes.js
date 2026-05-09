import express from "express";

import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import Order from "../models/Order.js";

const router = express.Router();

// CREATE ORDER (CHECKOUT)
router.post("/", protect, createOrder);

// GET MY ORDERS
router.get("/my", protect, getMyOrders);

// GET SINGLE ORDER
router.get("/:id", protect, getOrderById);

// UPDATE ORDER STATUS
router.put("/:id", protect, updateOrderStatus);

// ADMIN: GET ALL ORDERS
router.get("/admin/all", protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate("user", "name email");
  res.json(orders);
});

export default router;