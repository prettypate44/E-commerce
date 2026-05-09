import express from "express";
import { paystackPayment } from "../controllers/paymentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/paystack", protect, paystackPayment);

export default router;