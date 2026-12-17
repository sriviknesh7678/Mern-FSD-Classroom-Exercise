# Mern-FSD-Classroom-Exercise

Completed MERN Full Stack Development exercises (Exercises 01 through 05):

1. `01-MERN-USER-MANAGEMENT-EXERCISE/` - User Management CRUD API (Express, Mongoose, bcryptjs, MongoDB)
2. `02-MERN-JWT-AUTH-EXERCISE/` - JWT Authentication with HttpOnly Cookies and Role-Based Access
3. `03-MERN-USER-REQUEST-EXERCISE/` - User & Bank Loan Request Models with Lifecycle and Cascade Delete
4. `04-MERN-AUTH-FRONTEND-EXERCISE/` - React + Vite + Axios + React Router v7 Auth Frontend
5. `05-MERN-REQUEST-WORKFLOW-EXERCISE/` - Full-Stack Loan Request Workflow (`server/` + `client/`)

## Note Before Running

- Each backend exercise includes `.env.example` (do not commit `.env` or `node_modules`).
- Copy `.env.example` to `.env`, set `MONGO_URI` and a strong `JWT_SECRET`, and run `npm install`.
- For Exercises 02, 03, and 05 (`server/`), run `node scripts/createAdmin.js` once to create the single `ADMIN`, then remove `ADMIN_PASSWORD` from `.env`.
- For Exercises 04 and 05 (`client/`), update `https://YOUR-BACKEND.onrender.com` in `vercel.json` (and `vite.config.js` in Exercise 04) with your Render backend URL.
