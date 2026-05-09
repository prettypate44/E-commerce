import express from "express";

const router = express.Router();

import {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";

import { protect } from "../middleware/authMiddleware.js";

// GET CART
router.get("/", protect, getCart);

// ADD ITEM
router.post("/add", protect, addToCart);

// REMOVE ITEM
router.post("/remove", protect, removeFromCart);

// CLEAR CART
router.delete("/clear", protect, clearCart);

export default router;