import { useEffect, useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://your-backend-url.onrender.com/api/cart", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setCart(data.cartItems));
  }, []);

  return (
    <div>
      <h1>Cart</h1>

      {cart.map((item) => (
        <div key={item.product}>
          <h3>{item.name}</h3>
          <p>{item.quantity} x ${item.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;