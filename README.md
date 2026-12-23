# 🍔 Bytez – Food Delivery Application

## 1. About the Project

**Bytez** is a full-stack food delivery web application built with the **MERN stack** (MongoDB, Express, React, Node.js). Customers can browse a menu by category, add dishes to a cart and place orders. Online payment through **Stripe Checkout** is written into the code but **not configured yet** (see the note below). A separate **admin panel** lets restaurant staff manage menu items, track and update orders, and view registered users.

The project is split into three apps:

| Folder | Description |
|--------|-------------|
| `Frontend/` | Customer-facing React app |
| `admin/` | Admin dashboard (React) |
| `backend/` | REST API (Express + MongoDB) |

### 📸 Screenshots

#### 🏠 Home Page
![UI](https://github.com/user-attachments/assets/97c72706-0789-4cc6-92c8-3f4563630d9f)

#### 🛍️ Food Listing / UI
![Home](https://github.com/user-attachments/assets/76b7e5e9-2f8e-404d-9220-4c06b5a3bed3)

---

## 2. Features

### Customer App
- 🍽️ Browse food items and filter by category (Veg, Non-Veg, Pizza, Rolls, Desserts, etc.)
- 🛒 Add / remove items in a cart that is saved to the user's account
- 🔐 User registration and login with JWT authentication
- 💳 Stripe Checkout integration *(in progress, not configured yet)*
- 📦 "My Orders" page to view past orders and their delivery status
- 📱 Responsive UI

### Admin Panel
- 🔑 Admin-only login (role-based access)
- ➕ Add new food items with image upload
- ✏️ List, update and remove menu items
- 🚚 View all orders and update their status (e.g. Food Processing → Out for Delivery → Delivered)
- 👥 View registered users
- 📊 Dashboard overview

### Backend
- RESTful API for food, users, cart and orders
- Passwords hashed with bcrypt
- Admin routes protected by JWT + role middleware
- Image uploads handled with Multer
- Seed script to populate the menu with sample dishes

---

## 3. Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React 19, Vite, React Router, Axios, Context API |
| **Admin Panel** | React 19, Vite, React Router, Axios, React Toastify |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | JSON Web Tokens (JWT), bcrypt |
| **Payments** | Stripe *(not configured yet)* |
| **File Uploads** | Multer |

### Architecture

```
React Frontend ─┐
                ├──► Express REST API ──► MongoDB
React Admin ────┘          │
                           └──► Stripe (payments, not configured yet)
```

---

## 4. How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later) and npm
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### Step 1 – Clone the repository
```bash
git clone https://github.com/Samidhajoshi/Bytez-Food-Delivery-Application.git
cd Bytez-Food-Delivery-Application
```

### Step 2 – Set up the backend
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (copy `backend/.env.example`) and fill in your own values:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
PORT=4000
```

> ⚠️ Never commit your `.env` file — it is already listed in `.gitignore`.

(Optional) Seed the database with sample food items:
```bash
node seed.js
```

Start the server:
```bash
npm run server
```
The API runs at **http://localhost:4000**.

### Step 3 – Run the customer frontend
Open a new terminal:
```bash
cd Frontend
npm install
npm run dev
```
Open **http://localhost:5173** in your browser.

### Step 4 – Run the admin panel
Open another terminal:
```bash
cd admin
npm install
npm run dev
```
Vite will start it on the next free port (usually **http://localhost:5174**).

### Creating an admin account
Register a normal user through the customer app, then in MongoDB change that user's `role` field from `"user"` to `"admin"`. You can then log in to the admin panel with those credentials.

### ⚠️ Payments (Stripe) – not configured yet
The Stripe Checkout code is in `backend/controllers/orderController.js`, but no Stripe account is connected yet, so **placing an order will fail at the payment step**. Everything else (browsing, cart, login, admin panel) works without Stripe.

To enable payments later, add your Stripe test secret key to `backend/.env`:
```env
STRIPE_SECRET_KEY=sk_test_...
```
