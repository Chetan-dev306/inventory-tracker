const db = require("../config/db");

const getProducts = (req, res) => {
  const sql = "SELECT * FROM Products";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.status(200).json(result);
  });
};

const createProduct = (req, res) => {
  const { product_name, category, price, stock_quantity } = req.body;

  const sql =
    "INSERT INTO Products(product_name, category, price, stock_quantity) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [product_name, category, price, stock_quantity],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.status(201).json({
        message: "Product Added Successfully",
        id: result.insertId,
      });
    }
  );
};

const updateProduct = (req, res) => {
  const { id } = req.params;
  const { product_name, category, price, stock_quantity } = req.body;

  const sql = `
    UPDATE Products
    SET product_name=?, category=?, price=?, stock_quantity=?
    WHERE product_id=?
  `;

  db.query(
    sql,
    [product_name, category, price, stock_quantity, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.json({
        message: "Product Updated Successfully",
      });
    }
  );
};


const deleteProduct = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM Products WHERE product_id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    res.json({
      message: "Product Deleted Successfully",
    });
  });
};

const getProductById = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM Products WHERE product_id=?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      res.json(result[0]);
    }
  );
};

module.exports = {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductById
};