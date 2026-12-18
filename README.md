<<<<<<< HEAD
# CloudWise_SmritiPatel
Problem 2: CloudWise, a service-model and cost advisor Students build an app that recommends IaaS, PaaS or SaaS and a deployment model, compares monthly costs using a fictional "ABES Cloud" rate card, and simulates auto-scaling over 24 hours. Concepts: cloud characteristics, cloud economics, service models and deployment models.
=======
# CloudWise — Cloud workload decision assistant

A beginner-friendly React + Vite frontend and Express API for the fictional ABES Cloud rate card.
All pricing is simulated. No real cloud resources are provisioned and no charges are made.

## Features
- Workload form with 24-hour templates and custom traffic values
- Rule-based service/deployment recommendation and explanation
- 30-day cost comparison: on-demand IaaS, reserved IaaS, PaaS, SaaS, on-premise
- Storage and data-transfer costs shown separately
- Elasticity simulation with 70% target utilization, minimum one instance and one-hour scale-up delay
- Traffic shock simulation
- Savings advisor and mixed reserved/on-demand plan suggestion
- Green resource-efficiency indicator (not carbon measurement)
- CloudWise suitability score (transparent heuristic, not AI)
- Scenario save/list/share URL/compare (MongoDB when configured; in-memory fallback for local demo)
- GET /health and POST /api/estimate
- CSV export from the browser via printable report (PDF via browser print)

## Requirements
- Node.js 20+ recommended
- MongoDB Atlas free cluster (optional locally; required for persistent deployed scenarios)

## Run locally
Open two terminals:

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Backend: http://localhost:5000
Health: http://localhost:5000/health

### Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend: http://localhost:5173

If backend runs on another URL, set `VITE_API_URL` in `frontend/.env`.

## Deploy (free-tier availability/limits can change)
1. Push this project to a public GitHub repository.
2. Create a MongoDB Atlas free cluster if you need persistent saved scenarios. Add a database user and allow the deployed backend's network access according to Atlas guidance. Put the connection string in Render environment variables; never commit it.
3. Deploy `backend` as a Node Web Service on Render:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: `MONGODB_URI` = Atlas connection string (optional for ephemeral demo), `FRONTEND_ORIGIN` = deployed frontend URL, `ROLL_NO` = your actual roll number, `COMMIT_SHA` = commit SHA before submission.
4. Deploy `frontend` on Vercel:
   - Root Directory: `frontend`
   - Framework preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Environment Variable: `VITE_API_URL` = deployed backend URL (no trailing slash).
5. Redeploy frontend after setting `VITE_API_URL`. Test the deployed frontend and `BACKEND_URL/health`.
6. For MongoDB Atlas, set `MONGODB_URI` on Render. Without it, scenarios are stored only in backend memory and disappear on restart; this is not acceptable for final persistent deployment.
7. Set `FRONTEND_ORIGIN` to the exact deployed frontend origin. If using Vercel preview URLs, update it accordingly.

## Before submission
- Update `ROLL_NO` with your real university roll number.
- Verify `/health` returns `{ "roll_no": "...", "problem": 2, "commit": "..." }`.
- Update README project details and include live URLs.
- Test invalid inputs, 24 traffic values, saved scenario URL, comparison, and `/api/estimate`.
- Keep the service live during evaluation. Do not deploy after the hackathon deadline if the rules prohibit it.
- Declare AI tools used, if any, and ensure you can explain every file and calculation.

## Important modelling assumptions
- Monthly month = 720 hours (30 days).
- On-demand and PaaS compute are billed for each hour according to the hourly instance count.
- Reserved IaaS is modelled by reserving enough instances for peak demand and charging 40% less for all 720 hours.
- On-premise monthly equivalent = ₹240,000 / 36 + ₹3,000. Break-even chart uses cumulative initial investment + upkeep versus cumulative cloud spend.
- Storage and egress are added to each cloud option as separate line items. On-premise also includes the same storage/egress assumptions for comparable totals.
- SaaS has unlimited stated capacity and ₹150/user/month; SaaS is only a reasonable recommendation when the user selects ready-made software.
- Elasticity simulator assumes scale-down can happen immediately; only scale-up has the specified one-hour delay.
- For each hour, newly required instances become available in the next hour. SLA breach means available capacity at 70% target utilization is below demand.
- The green indicator is a simple utilization-based efficiency proxy. It is not an estimate of actual energy use or carbon emissions.
- The CloudWise score is a transparent heuristic based on cost, elasticity and suitability; it is not a trained ML model.
>>>>>>> ac82690 (cloud hackathon project)
