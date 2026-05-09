async function loadProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  const products = await res.json();

  let html = "";
1 
  products.forEach((p) => {
    html += `
      <div class="col-md-4">
        <div class="card p-2">
          <img src="${p.image}" class="card-img-top" />
          <h5>${p.name}</h5>
          <p>$${p.price}</p>

          <button onclick="addToCart('${p._id}')" class="btn btn-primary">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });

  document.getElementById("productList").innerHTML = html;
}