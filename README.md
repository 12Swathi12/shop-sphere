# Real-Time Sales Analytics Dashboard - ShopSphere

A professional MERN stack capstone project featuring real-time analytics, JWT authentication, and a responsive dashboard.

## 📌 Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Chart.js, Socket.IO Client
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Real-Time**: Socket.IO
- **Auth**: JWT (JSON Web Tokens)

## 📁 Folder Structure
```
shopsphere-analytics/
├── backend/            # Express Server
│   ├── config/         # DB Connection
│   ├── controllers/    # Logic for Auth, Orders, Analytics
│   ├── middleware/     # Auth & Admin checks
│   ├── models/         # Mongoose Models
│   ├── routes/         # API Routes
│   └── server.js       # Entry Point
├── frontend/           # React App
│   ├── src/
│   │   ├── components/ # Reusable UI Components
│   │   ├── context/    # Auth State Management
│   │   ├── pages/      # Dashboard and Login
│   │   └── services/   # Axios API setup
│   └── tailwind.config.js
└── sample-data.json    # Data for seeding
```

## 🚀 Setup Steps

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - The `.env` file is pre-created.
   - Default MongoDB URI: `mongodb://localhost:27017/shopsphere` (Ensure MongoDB is running locally).
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:5000`.

### 2. Frontend Setup
1. Open a new terminal and navigate to frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:5173`.

## 🔐 Authentication (JWT)
- **Login Endpoint**: `POST /api/auth/login`
- **Register Endpoint**: `POST /api/auth/register`
- **Flow**:
  1. User logs in.
  2. Server returns a JWT.
  3. Frontend stores JWT in LocalStorage.
  4. Axios interceptor attaches `Authorization: Bearer <token>` requests.

### Default Users (Register these first or seed DB)
- **Admin**: `admin@example.com` / `password123` (Role: `admin`)
- **User**: `john@example.com` / `password123` (Role: `user`)
*Note: You can pass "role": "admin" in the register body to create an admin.*

## 📊 API Documentation

### Orders
- `POST /api/orders`: Create order (emits socket event).
- `GET /api/orders`: Fetch all orders (Admin).
- `POST /api/orders/bulk`: Bulk insert.

### Analytics (Admin Only)
- `GET /api/analytics/revenue`: Total revenue of completed orders.
- `GET /api/analytics/monthly-sales`: Monthly sales breakdown.
- `GET /api/analytics/top-customers`: Top 5 customers by spending.

## 📡 Real-Time Features
- **Library**: Socket.IO
- **Event**: `newOrder` is emitted whenever an order is created.
- **Frontend Action**: Dashboard listens for `newOrder` and re-fetches analytics data automatically without refresh.

## 🏃 Running Locally
1. Ensure `mongod` is running.
2. Start Backend (`npm run dev` in `backend`).
3. Start Frontend (`npm run dev` in `frontend`).
4. Register a user as Admin (easiest via Postman first).
5. Log in to the Dashboard.
6. Use Postman or another client to POST a new order to `/api/orders`.
7. Watch the Dashboard update instantly!

## 🎓 Academic Compliance
- **MERN Architecture**: Strictly followed.
- **REST APIs**: Implemented with standard conventions.
- **Security**: Password hashing (Bcrypt) and Protected Routes (JWT).
- **Code Quality**: Modular structure.
