async function placeOrder() {
  const address = document.getElementById("address").value;
  const city = document.getElementById("city").value;
  const country = document.getElementById("country").value;

  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      shippingAddress: { address, city, country },
      paymentMethod: "Paystack",
    }),
  });

  const data = await res.json();
  alert("Order placed!");
  window.location.href = "cart.html";
};              