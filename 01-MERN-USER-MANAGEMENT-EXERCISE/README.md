# 01 - MERN User Management Exercise

REST API for User Management (CRUD) with Express, Mongoose, bcryptjs, and MongoDB.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `PORT` and `MONGO_URI`.
3. Start the server:
   ```bash
   npm start
   ```

## Endpoints

| Operation | Method | Endpoint |
| --- | --- | --- |
| Health check | `GET` | `/health` |
| Add user | `POST` | `/api/users` |
| Get all users | `GET` | `/api/users` |
| Get one user | `GET` | `/api/users/:id` |
| Update user | `PATCH` | `/api/users/:id` |
| Delete user | `DELETE` | `/api/users/:id` |
