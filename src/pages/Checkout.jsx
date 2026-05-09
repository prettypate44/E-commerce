import { useState } from "react";

const Checkout = () => {
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  const payNow = async () => {
    // 1. Create order first
    const orderRes = await fetch(
      "https://your-backend-url.onrender.com/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          shippingAddress: { address, city, country },
          paymentMethod: "Paystack",
        }),
      }
    );

    const order = await orderRes.json();

    // 2. Initialize payment
    const payRes = await fetch(
      "https://your-backend-url.onrender.com/api/payments/paystack",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          orderId: order._id,
          email: JSON.parse(localStorage.getItem("user")).email,
        }),
      }
    );

    const payment = await payRes.json();

    // 3. Redirect user to Paystack checkout
    window.location.href =
      payment.data.authorization_url;
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>

      <input
        placeholder="Address"
        onChange={(e) => setAddress(e.target.value)}
      />

      <input
        placeholder="City"
        onChange={(e) => setCity(e.target.value)}
      />

      <input
        placeholder="Country"
        onChange={(e) => setCountry(e.target.value)}
      />

      <button onClick={payNow}>
        Pay Now
      </button>
    </div>
  );
};

export default Checkout;