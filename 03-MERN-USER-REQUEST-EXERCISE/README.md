# 03 - MERN User & Bank Loan Request Exercise

REST API connecting `User` and `Request` Mongoose models with role-based and owner-based access, request lifecycle (`PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`), and cascade delete.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `MONGO_URI` and a strong `JWT_SECRET`.
3. Create the single ADMIN user:
   ```bash
   node scripts/createAdmin.js
   ```
   Remove `ADMIN_PASSWORD` from `.env` afterwards.
4. Start the server:
   ```bash
   npm start
   ```
