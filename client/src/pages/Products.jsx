import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Products({ products, fetchProducts }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [category, setCategory] = useState("");

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error(error);
      alert("Failed to delete product");
    }
  };

  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.product_name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCategory =
    category === "" ||
    product.category === category;

  return matchesSearch && matchesCategory;
});

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.stock_quantity),
    0
  );

  const inventoryValue = products.reduce(
    (sum, item) =>
      sum +
      Number(item.price) * Number(item.stock_quantity),
    0
  );

  const lowStock = products.filter(
    (item) => Number(item.stock_quantity) < 20
  ).length;

  return (
    <div className="pb-10">
      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Products
          </h3>
          <p className="text-3xl font-bold">
            {totalProducts}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Total Stock
          </h3>
          <p className="text-3xl font-bold">
            {totalStock}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Low Stock Items
          </h3>
          <p className="text-3xl font-bold text-red-500">
            {lowStock}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-gray-500">
            Inventory Value
          </h3>
          <p className="text-3xl font-bold">
            ₹{inventoryValue.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-96 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="border rounded-lg px-4 py-2"
>
  <option value="">All Categories</option>
  <option value="Electronics">Electronics</option>
  <option value="Accessories">Accessories</option>
</select>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow">
        <table className="min-w-full">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="px-4 py-3 text-left">
                ID
              </th>
              <th className="px-4 py-3 text-left">
                Product Name
              </th>
              <th className="px-4 py-3 text-left">
                Category
              </th>
              <th className="px-4 py-3 text-left">
                Price
              </th>
              <th className="px-4 py-3 text-left">
                Stock
              </th>
              <th className="px-4 py-3 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr
                  key={product.product_id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="px-4 py-3">
                    {product.product_id}
                  </td>

                  <td className="px-4 py-3 font-medium">
                    {product.product_name}
                  </td>

                  <td className="px-4 py-3">
                    {product.category}
                  </td>

                  <td className="px-4 py-3">
                    ₹{product.price}
                  </td>

                  <td
                    className={`px-4 py-3 font-semibold ${
                      product.stock_quantity < 20
                        ? "text-red-500"
                        : "text-green-600"
                    }`}
                  >
                    {product.stock_quantity}
                  </td>

                  <td className="px-4 py-3 flex gap-2">
                    <button
                      onClick={() =>
                        navigate(
                          `/edit/${product.product_id}`
                        )
                      }
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(
                          product.product_id
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-4"
                >
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;