import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = () => {
    fetch("https://your-backend-url.onrender.com/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    await fetch(`https://your-backend-url.onrender.com/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    fetchProducts();
  };

  return (
    <AdminLayout>
      <h1>Products</h1>

      {products.map(p => (
        <div key={p._id} style={{ borderBottom: "1px solid #ccc" }}>
          <h3>{p.name}</h3>
          <p>${p.price}</p>

          <button onClick={() => deleteProduct(p._id)}>
            Delete
          </button>
        </div>
      ))}
    </AdminLayout>
  );
};






//upgrade products page to allow admin to delete products and show product images  
import { useEffect, useState } from "react";

const Product = ({ id }) => {
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    // load product
    fetch(`https://your-backend-url/api/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));

    // load related
    fetch(`https://your-backend-url/api/recommendations/related/${id}`)
      .then(res => res.json())
      .then(data => setRelated(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div>
      <h1>{product.name}</h1>
      <p>${product.price}</p>

      <h3>Related Products</h3>

      <div style={{ display: "flex", gap: "20px" }}>
        {related.map((p) => (
          <div key={p._id}>
            <img src={p.image} width="100" />
            <p>{p.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;

export default Products;