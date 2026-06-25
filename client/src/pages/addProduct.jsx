import { useState } from "react";
import API from "../services/api";

function AddProduct({ fetchProducts }) {
  const [form, setForm] = useState({
    product_name: "",
    category: "",
    price: "",
    stock_quantity: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", form);

      fetchProducts();

      setForm({
        product_name: "",
        category: "",
        price: "",
        stock_quantity: "",
      });
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product");
    }
  };

  return (
    <div className="bg-white shadow rounded-xl p-6 mb-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">
        Add Product
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-5 gap-4 items-end"
      >
        <input
          type="text"
          name="product_name"
          placeholder="Product Name"
          value={form.product_name}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <input
          type="number"
          name="stock_quantity"
          placeholder="Stock Quantity"
          value={form.stock_quantity}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 font-medium"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;