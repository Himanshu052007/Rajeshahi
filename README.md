# राजेशाही — Rajeshahi Men's Ethnic Store

> **Tradition. Elegance. Royalty.**

A full-stack production-ready e-commerce platform for Rajeshahi, a men's ethnic wear store based in Jalgaon.

---

## 🛍️ Features

- **Full E-Commerce**: Browse, filter, search, add to cart, checkout
- **Auth System**: Register/Login with JWT, protected routes
- **Razorpay Payments**: Online payment with UPI, cards, netbanking
- **Admin Dashboard**: Manage products, orders, users
- **Responsive Design**: Mobile-first, works on all devices
- **Royal Aesthetic**: Deep maroon + gold color palette

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite + Tailwind CSS |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Auth | JWT + bcrypt |
| Payments | Razorpay |
| State | Zustand |
| Images | Cloudinary |

## 🚀 Setup Guide

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free)
- Razorpay account (test mode)
- Cloudinary account (free)

### 1. Clone & Install

```bash
git clone https://github.com/Himanshu052007/Rajeshahi.git
cd Rajeshahi

# Install backend
cd backend && npm install

# Install frontend
cd ../frontend && npm install
```

### 2. Backend Environment

Create `backend/.env` from `backend/.env.example`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
CLIENT_URL=http://localhost:5173
```

### 3. Seed the Database

```bash
cd backend
node src/utils/seedData.js
```

This creates:
- 8 sample products
- Admin user: `admin@rajeshahi.com` / `admin123`

### 4. Run Development

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open http://localhost:5173

## 📱 Pages

| Page | Route |
|---|---|
| Home | `/` |
| Shop | `/shop` |
| Product Detail | `/product/:slug` |
| About | `/about` |
| Contact | `/contact` |
| Cart | `/cart` |
| Checkout | `/checkout` |
| My Orders | `/orders` |
| Login | `/login` |
| Register | `/register` |
| Admin | `/admin` |

## 🏪 Store Details

- **Location**: Shop No.1, Nikita Apartment, Opp. Hans Handloom, Baliram Peth, Jalgaon
- **Phone**: 8149610530 / 9225297110

---

Built with ❤️ for Rajeshahi
