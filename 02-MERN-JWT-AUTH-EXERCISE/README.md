# 02 - MERN JWT Authentication Exercise

Standalone JWT authentication API with HttpOnly cookies and role-based access control.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set `MONGO_URI` and a strong `JWT_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
3. Create the single ADMIN user:
   ```bash
   node scripts/createAdmin.js
   ```
   Remove `ADMIN_PASSWORD` from `.env` afterwards.
4. Start the server:
   ```bash
   npm start
   ```
