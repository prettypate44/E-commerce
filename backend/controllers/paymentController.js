import axios from "axios";
import Order from "../models/Order.js";

// INITIATE PAYMENT
export const paystackPayment = async (req, res) => {
  try {
    const { orderId, email } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email,
        amount: order.totalPrice * 100, // kobo
        metadata: {
          orderId: order._id,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// WEBHOOK
export const paystackWebhook = async (req, res) => {
  try {
    const event = req.body;

    if (event.event === "charge.success") {
      const orderId = event.data.metadata.orderId;

      const order = await Order.findById(orderId);

      if (order) {
        order.isPaid = true;
        order.paymentMethod = "Paystack";
        await order.save();
      }
    }

    res.sendStatus(200);
  } catch (error) {
    res.sendStatus(500);
  }
};