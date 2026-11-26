# 🛍️ NexStore — Full-Stack E-Commerce Platform with Real-Time Order Tracking & Admin Control Panel

A production-ready full-stack online store and order management system built with **React 18**, **Tailwind CSS**, **Node.js**, **Express**, and **SQLite / MySQL**.

Inspired by industry-standard e-commerce systems demonstrated in tutorial references ([Part 1 Demo](https://www.youtube.com/watch?v=kIOTtRf9Drk) & [E-Commerce Growth Guide](https://www.youtube.com/watch?v=colyN4UotyU)), **NexStore** delivers a clean modern consumer shopping experience alongside a comprehensive administrative back-office.

---

## 🌟 Key Features

### 🛒 Customer Storefront
* **Dynamic Product Catalog**: Multi-faceted filtering by Category, Brand, Price Range, and In-Stock status, plus real-time debounced keyword search.
* **Grid & List Views**: Flexible display modes with sorting by Newest, Price (Low/High), Customer Rating, and Popularity.
* **Interactive Product Details**: High-resolution image gallery with thumbnail previews, technical specifications tables, stock indicators, and customer reviews with rating stars.
* **Smart Shopping Cart**: Slide-out quick cart drawer with real-time free delivery progress bar, quantity steppers, item removal, and dedicated full Cart page.
* **Coupon & Promotion Engine**: Apply coupon codes (`WELCOME20`, `FLASHSALE`, `SAVE10`, `SUPER50`) with instant validation and cart subtotal deductions.
* **Streamlined Checkout**: Step-by-step or one-page checkout capturing customer contact, shipping destination, shipping method, and interactive card preview / Cash on Delivery.
* **Live Parcel Tracking & Timeline**: Visual step-by-step milestone tracker (**Placed ➔ Confirmed ➔ Processing ➔ Shipped ➔ Delivered**) with carrier tracking number copy button and printable receipts.
* **Customer Dashboard**: Track order history, review order status, cancel pending orders, manage profile details, and maintain a saved Wishlist.

### 🛡️ Admin Management Portal (Role-Based Access Control)
* **Real-Time KPIs**: Total Store Revenue, Total Order Count, Pending Orders, Live Products, and Registered Shoppers.
* **Inventory Alerts**: Automatic detection and low-stock warnings for products with ≤ 10 units left.
* **Product Catalog CRUD**: Add new products with image URLs, specifications, prices, compare prices, and stock; edit or delete existing items.
* **Order Fulfillment Pipeline**: Filter orders by status, view ordered products & shipping addresses, and update fulfillment milestones (`Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`) and payment status (`Paid`, `Pending`) in real-time.
* **All Payments & Invoices**: View verified customer payment transactions, invoice numbers (`INV-2026-XXXX`), payment modes (Razorpay/UPI, Card, NetBanking, COD), and transaction reference IDs matching the course requirements.
* **Category & Brand Management**: Create and manage store departments and brand partners.
* **Customer Lifetime Value**: Review customer accounts, order counts, and total spent.
* **Promotional Discount Management**: Create new discount codes (percentage or fixed amount), set minimum purchase requirements, and monitor active coupons.

---

## ⚡ Quick Start Guide

### Prerequisites
* **Node.js** (v18.0.0 or later, v22+ recommended)
* **npm** (v9+ or v10+)

### 1. Installation
All dependencies are already installed in both `server/` and `client/`. To install or refresh at any time:

```bash
# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Run the Application (Unified Dev Runner)
From the root folder, run:

```bash
npm start
# OR
node dev.js
```

This concurrently starts:
* **Backend API Server**: `http://localhost:5000` (and `http://localhost:5000/api`)
* **Frontend Vite Dev Server**: `http://localhost:5173`
* **Single Unified Production Port**: When built (`client/dist`), Express automatically serves the complete frontend on `http://localhost:5000`!

---

## 🔑 Demo Login Credentials

For instant evaluation, the login page (`/login`) includes **1-Click Auto-Fill Demo buttons**:

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@shop.com` | `admin123` | Full access to Admin Dashboard, Orders, Products, Categories, Coupons |
| **Customer** | `user@shop.com` | `user123` | Storefront browsing, Cart, Checkout, Order Tracking, Profile |

---

## 🎟️ Active Demo Coupon Codes

Test checkout discount logic using any of these seeded promo codes:
* `WELCOME20` — 20% OFF (Minimum order $50)
* `FLASHSALE` — 15% OFF (Minimum order $100)
* `SAVE10` — $10 Flat Discount (Minimum order $40)
* `SUPER50` — $50 Flat Discount (Minimum order $250)

---

## 🗄️ Database Architecture & Migration

The system uses an embedded, zero-configuration SQLite database (`server/data/ecommerce.db`) that initializes and seeds automatically on first run without needing external service setup.

### Switching to MySQL or PostgreSQL
If you prefer running against an external MySQL or PostgreSQL instance:
1. Open `server/src/data/schema.sql` to inspect or execute the DDL table definitions:
   * `users`
   * `categories`
   * `brands`
   * `products`
   * `orders`
   * `order_items`
   * `reviews`
   * `coupons`
2. Update `server/.env` with your database credentials (`DB_TYPE=mysql`, `MYSQL_HOST`, etc.).

---

## 📡 REST API Reference

### Authentication (`/api/auth`)
* `POST /api/auth/register` — Register a new customer
* `POST /api/auth/login` — Sign in and receive JWT token
* `GET /api/auth/me` — Get authenticated user details *(Bearer token required)*
* `PUT /api/auth/profile` — Update user profile *(Bearer token required)*
* `PUT /api/auth/change-password` — Change password with current password verification *(Bearer token required)*

### Products (`/api/products`)
* `GET /api/products` — Filter products (`search`, `category`, `brand`, `minPrice`, `maxPrice`, `sort`, `page`, `limit`)
* `GET /api/products/:id` — Get product by ID or slug with reviews and related recommendations
* `POST /api/products` — Add product *(Admin only)*
* `PUT /api/products/:id` — Update product *(Admin only)*
* `DELETE /api/products/:id` — Delete product *(Admin only)*
* `POST /api/products/:id/reviews` — Submit review rating & feedback

### Orders & Tracking (`/api/orders`)
* `POST /api/orders` — Create new order with inventory deduction and total calculation
* `GET /api/orders/my-orders` — View authenticated user's order history
* `GET /api/orders/track/:identifier` — Track order by ID or order number (`ORD-2026-XXXX`) with milestone timeline
* `POST /api/orders/:id/cancel` — Cancel pending order and restore stock

### Admin Back-Office (`/api/admin`)
* `GET /api/admin/stats` — Retrieve revenue, order counts, customer stats, and inventory alerts
* `GET /api/admin/orders` — List and filter all orders
* `PUT /api/admin/orders/:id/status` — Update order status, payment status, tracking number, and delivery date
* `GET /api/admin/customers` — List registered customers and lifetime value
* `GET /api/admin/payments` — View all customer payments, invoice numbers, and gateway transaction IDs
* `DELETE /api/admin/payments/:id` — Delete payment transaction record

---

## 🧪 Automated Test Suite

A comprehensive end-to-end verification script validates all API endpoints, database operations, auth roles, and tracking milestones:

```bash
node test-suite.js
```

**Results (20 Automated Tests):**
* ✅ Phase 1: System & API Health
* ✅ Phase 2: Product Catalog & Multi-faceted Filtering
* ✅ Phase 3: Coupon & Discount Calculation Engine
* ✅ Phase 4: Customer & Administrator Role Authentication
* ✅ Phase 5: Checkout & Order Placement
* ✅ Phase 6: Real-Time Order Tracking & Milestones
* ✅ Phase 7: Admin Pipeline & Live Status Synchronization
* ✅ Phase 8: Admin Dashboard KPI Analytics
* ✅ Phase 9: All Payments & Invoices (Course Feature)
* ✅ Phase 10: Change Account Password & Verification (Course Feature)
