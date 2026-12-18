# 05 - MERN Loan Request Workflow Exercise (Full Stack)

Full-stack loan request workflow application (`DRAFT` -> `PENDING` -> `APPROVED` / `REJECTED` / `CANCELLED`, plus soft-deleted `Discarded` drafts) built with Express + Mongoose (`server/`) and React + Vite + Axios + React Router (`client/`).

## Local Setup

### Server
1. `cd server`
2. `npm install`
3. Copy `.env.example` to `.env`, set `MONGO_URI` and a strong `JWT_SECRET`.
4. Run `node scripts/createAdmin.js`, then remove `ADMIN_PASSWORD` from `.env`.
5. Run `npm start` (http://localhost:5000).

### Client
1. `cd client`
2. `npm install`
3. Run `npm run dev` (http://localhost:5173).

## Deployment
- **Render (Server):** Root Directory `05-MERN-REQUEST-WORKFLOW-EXERCISE/server`, Build `npm install`, Start `npm start`, env vars `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=1d`, `NODE_ENV=production`.
- **Vercel (Client):** Update `client/vercel.json` with your Render URL (no trailing slash), Root Directory `05-MERN-REQUEST-WORKFLOW-EXERCISE/client`, Build `npm run build`, Output `dist`.
