async function addToCart(productId) {
  const res = await fetch(`${BASE_URL}/cart/add`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      productId,
      quantity: 1,
    }),
  });

  const data = await res.json();
  alert("Added to cart!");
} 
//load cart items
async function loadCart() {
  const res = await fetch(`${BASE_URL}/cart`, {
    headers: authHeaders(),
  });

  const cart = await res.json();

  let html = "";

  cart.cartItems.forEach((item) => {
    html += `
      <div>
        <h5>${item.name}</h5>
        <p>${item.quantity} x $${item.price}</p>
      </div>
    `;
  });

  document.getElementById("cartList").innerHTML = html;
}