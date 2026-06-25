import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import API from "./services/api";

import AddProduct from "./pages/AddProduct";
import Products from "./pages/Products";
import EditProduct from "./pages/EditProduct";
import Navbar from "./components/Navbar";

function App() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Tailwind Test */}
     <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <div className="max-w-7xl mx-auto px-4">
              <AddProduct fetchProducts={fetchProducts} />

              <Products
                products={products}
                fetchProducts={fetchProducts}
              />
            </div>
          }
        />

        <Route
          path="/edit/:id"
          element={<EditProduct />}
        />
      </Routes>
    </div>
  );
}

export default App;