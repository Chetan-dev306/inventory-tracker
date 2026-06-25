# Inventory Tracker

A full-stack Inventory Management System built using React, Node.js, Express.js, MySQL, and Tailwind CSS for managing products, inventory stock, and dashboard analytics.

## Intern Details

**Name:** Chetan Bhivate
**Intern ID:** CITS2466

---

## Overview

A full-stack Inventory Management System that helps users manage inventory efficiently by allowing them to add, update, delete, search, and monitor products.

---

## Features

* Add Products
* View Products
* Edit Products
* Delete Products
* Search Products
* Dashboard Statistics
* Low Stock Monitoring
* REST API Integration
* MySQL Database Storage
* Tailwind CSS User Interface

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MySQL

### Development Tools

* VS Code
* Git
* GitHub
* Postman

---

## Project Structure

```text
inventory-tracker
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── routes
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── screenshots
│   ├── dashboard.png
│   └── editProduct.png
│
└── README.md
```

---

## Database Schema

### Products Table

```sql
CREATE TABLE Products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    price DECIMAL(10,2),
    stock_quantity INT
);
```

---

## API Endpoints

### Get All Products

```http
GET /api/products
```

### Get Product By ID

```http
GET /api/products/:id
```

### Add Product

```http
POST /api/products
```

### Update Product

```http
PUT /api/products/:id
```

### Delete Product

```http
DELETE /api/products/:id
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Chetan-dev306/inventory-tracker.git
cd inventory-tracker
```

---

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=inventory_tracker
```

Run Backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## Screenshots

### Dashboard

![Dashboard](./screenshots/dashboard.png)

The dashboard provides:

* Total Products
* Total Stock
* Low Stock Items
* Inventory Value
* Product Search

---

### Edit Product

![Edit Product](./screenshots/editProduct.png)

The Edit Product page allows users to:

* Update Product Name
* Update Category
* Update Price
* Update Stock Quantity
* Save Changes Instantly

---

## Learning Outcomes

Through this project, I learned:

* Building REST APIs using Express.js
* Connecting React Frontend with Backend APIs
* Managing MySQL Databases
* Implementing CRUD Operations
* Using Tailwind CSS for Modern UI Design
* Routing with React Router
* Version Control using Git and GitHub

---

## Future Enhancements

* Product Image Upload
* User Authentication
* Role-Based Access Control
* Inventory Reports
* Charts and Analytics
* Cloud Deployment

---

## GitHub Repository

Repository Link:

https://github.com/Chetan-dev306/inventory-tracker

---

## Author

**Chetan Bhivate**

GitHub: https://github.com/Chetan-dev306

