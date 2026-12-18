# Mern-FSD-Classroom-Exercise

Completed MERN Full Stack Development exercises (Exercises 01 through 05):

1. `01-MERN-USER-MANAGEMENT-EXERCISE/` - User Management CRUD API (Express, Mongoose, bcryptjs, MongoDB)
2. `02-MERN-JWT-AUTH-EXERCISE/` - JWT Authentication with HttpOnly Cookies and Role-Based Access
3. `03-MERN-USER-REQUEST-EXERCISE/` - User & Bank Loan Request Models with Lifecycle and Cascade Delete
4. `04-MERN-AUTH-FRONTEND-EXERCISE/` - React + Vite + Axios + React Router v7 Auth Frontend
5. `05-MERN-REQUEST-WORKFLOW-EXERCISE/` - Full-Stack Loan Request Workflow (`server/` + `client/`)

---

## Running Locally (Step-by-Step)

### Prerequisites
- Node.js 20+ (LTS) and npm
- MongoDB Atlas URI (or local MongoDB running at `mongodb://127.0.0.1:27017`)
- *(Windows PowerShell note: if script execution policy blocks `npm`, run `npm.cmd` instead of `npm`.)*

### 1. Backend Exercises (`01`, `02`, `03`, `05/server`)
In each backend folder (`01-...`, `02-...`, `03-...`, or `05-.../server`):
1. Install packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in:
   - `MONGO_URI` (your MongoDB Atlas or local MongoDB connection string)
   - `JWT_SECRET` (required in `02`, `03`, `05/server`)
   - `NODE_ENV=development` (keeps HttpOnly auth cookies working over local HTTP)
3. *(For `02`, `03`, `05/server`)* Create the single `ADMIN` user once (with `ADMIN_*` vars in `.env`), then remove `ADMIN_PASSWORD` from `.env`:
   ```bash
   node scripts/createAdmin.js
   ```
4. Start the backend server:
   ```bash
   npm start
   ```
   Health check: `http://localhost:5000/health` (`{"status":"OK","message":"Server is running"}`).

### 2. Frontend Exercises (`04` and `05/client`)
1. Make sure the matching backend is running on `http://localhost:5000` (`02` or `03` for Exercise `04`; `05/server` for Exercise `05`).
   *(For Exercise `04`, `vite.config.js` defaults to `http://localhost:5000` and supports `VITE_BACKEND_URL` override.)*
2. Install dependencies and start Vite:
   ```bash
   npm install
   npm run dev
   ```
3. Build production bundle (`dist/`):
   ```bash
   npm run build
   ```

---

## Deploying to Cloud (Render + Vercel)

Because Exercises `04` and `05/client` use **HttpOnly cookies** via same-origin `/api/*` rewrites:
1. **Deploy Backend on Render:**
   - Create a Web Service with **Root Directory** set to your backend folder (`02-...`, `03-...`, or `05-MERN-REQUEST-WORKFLOW-EXERCISE/server`).
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=1d`, `NODE_ENV=production`.
   - Create the `ADMIN` account once via Render Shell or locally against the same `MONGO_URI` using `node scripts/createAdmin.js`.
2. **Deploy Frontend on Vercel:**
   - Replace `https://YOUR-BACKEND.onrender.com` inside `vercel.json` (in `04-MERN-AUTH-FRONTEND-EXERCISE/` or `05-MERN-REQUEST-WORKFLOW-EXERCISE/client/`) with your live Render URL (no trailing slash).
   - Import the repo on Vercel with **Root Directory** set to `04-MERN-AUTH-FRONTEND-EXERCISE` or `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`, **Build Command** `npm run build`, and **Output Directory** `dist`.
