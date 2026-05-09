import express from "express";

import {
  getRelatedProducts,
  getPopularProducts,
} from "../controllers/recommendationController.js";

const router = express.Router();

// PUBLIC
router.get("/related/:id", getRelatedProducts);
router.get("/popular", getPopularProducts);

export default router;