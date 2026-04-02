import React, { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct } from "../api";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", quantity: "", price: "" });

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addProduct(form);
    fetchProducts();
  };

  return (
    <div>
      <h2>Inventory</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
        <input placeholder="Quantity" onChange={e => setForm({...form, quantity: e.target.value})} />
        <input placeholder="Price" onChange={e => setForm({...form, price: e.target.value})} />
        <button>Add</button>
      </form>

      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - {p.quantity} - ₹{p.price}
            <button onClick={() => deleteProduct(p.id).then(fetchProducts)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;