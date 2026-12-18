# ☁️ CloudWise – Intelligent Cloud Cost Estimation & Optimization Platform

**Make smarter cloud decisions. Optimize costs. Scale efficiently.**

CloudWise is a cloud cost estimation and optimization platform designed to help users understand, compare, and optimize the estimated cost of deploying their applications on different cloud service and deployment models.

It analyzes application workload requirements, estimates monthly infrastructure expenses, recommends suitable cloud solutions, and provides insights into scalability, cost savings, and resource efficiency.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [How It Works](#-how-it-works)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Cost Estimation Model](#-cost-estimation-model)
- [API Endpoints](#-api-endpoints)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Limitations and Future Enhancements](#-limitations-and-future-enhancements)

---

## 🌐 Overview

CloudWise simplifies cloud infrastructure planning by converting application requirements into understandable cost estimates and optimization recommendations.

Users can enter workload details such as:

- Number of expected users
- Monthly traffic distribution
- Storage requirements
- Data transfer requirements
- Operating system control requirements
- Application accessibility
- Infrastructure preferences

Based on these inputs, CloudWise generates cost comparisons, infrastructure recommendations, scalability insights, and optimization suggestions.

**The goal is to make cloud infrastructure decisions easier, more transparent, and more cost-efficient.**

---

## ❗ Problem Statement

Choosing the right cloud infrastructure can be challenging, especially when users have to consider multiple factors:

- Different cloud service models have different pricing structures.
- Infrastructure costs can increase with application traffic.
- Selecting insufficient resources can affect application performance.
- Over-provisioning leads to unnecessary expenses.
- Comparing deployment models requires technical and financial understanding.

Many developers and small organizations lack a simple way to estimate infrastructure costs before deploying their applications.

## 💡 Our Solution

CloudWise provides a centralized platform that:

1. Analyzes application workload requirements.
2. Recommends suitable cloud service and deployment models.
3. Estimates costs across multiple infrastructure options.
4. Simulates traffic fluctuations and elasticity.
5. Identifies potential cost-saving opportunities.
6. Provides resource-efficiency insights.

---

## 🚀 Key Features

### 1. Workload-Based Cost Estimation

Users enter their application requirements, and CloudWise calculates estimated infrastructure expenses based on the submitted workload.

### 2. Smart Cloud Recommendations

Recommends suitable cloud service and deployment models based on workload characteristics and infrastructure requirements.

### 3. Five-Option Cloud Cost Comparison

Compares estimated expenses across five infrastructure options, helping users understand the differences between available choices.

### 4. Elasticity Simulator

Demonstrates how infrastructure resources can scale according to workload demand.

It considers scale-up delays and scale-down behavior in its simulation.

### 5. Traffic Shock Simulator

Allows users to simulate sudden increases in application traffic using a configurable traffic multiplier.

This helps illustrate how unexpected demand can affect infrastructure requirements and costs.

### 6. Smart Savings Advisor

Highlights potential cost-saving opportunities by comparing estimated infrastructure expenses and identifying optimization possibilities.

### 7. Green Cloud Indicator

Provides a resource-utilization-based efficiency indicator to encourage better infrastructure utilization and reduce unnecessary resource allocation.

### 8. CloudWise Score

Generates an overall score based on the platform's workload and resource-efficiency evaluation logic.

### 9. Scenario Management

Users can save workload estimation scenarios and retrieve previously saved scenarios through the backend.

### 10. Scenario Comparison and Sharing

Supports comparing saved scenarios and sharing scenario information through the application's sharing functionality.

### 11. Reports and Visualization

Provides graphical representations of estimated costs and workload-related insights. Users can also use the browser's print functionality to save or print reports as PDF.

---

## ⚙️ How It Works

The CloudWise workflow follows these steps:

**Step 1 – Enter Workload Details**

The user provides application requirements, including users, traffic, storage, and data transfer.

**Step 2 – Analyze Requirements**

The backend processes the submitted workload using the estimation and recommendation logic.

**Step 3 – Generate Cloud Recommendations**

The system evaluates the workload and suggests suitable cloud service and deployment models.

**Step 4 – Estimate Infrastructure Costs**

The platform calculates estimated expenses for different infrastructure options.

**Step 5 – Simulate Scalability**

Users can explore how changes in traffic affect resource requirements and estimated expenses.

**Step 6 – Optimize**

CloudWise presents potential savings and resource-efficiency insights.

**Step 7 – Save and Compare**

Users can save scenarios, retrieve previous estimates, and compare different workload configurations.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Recharts | Data visualization |
| Git & GitHub | Version control and source code management |
| Render | Backend deployment |
| Vercel | Frontend deployment |

---

## 🏗️ System Architecture

```text
              USER
                |
                v
       REACT + VITE FRONTEND
                |
                v
          EXPRESS REST API
                |
        +-------+--------+
        |                |
        v                v
  ESTIMATION &       MONGODB ATLAS
  RECOMMENDATION     SCENARIO STORAGE
     ENGINE
        |
        v
  COST COMPARISON
  ELASTICITY SIMULATION
  TRAFFIC SHOCK ANALYSIS
  SAVINGS ADVISOR
  GREEN CLOUD INDICATOR
  CLOUDWISE SCORE
        |
        v
    RESULTS & CHARTS
        |
        v
       USER
```

---

## 💰 Cost Estimation Model

CloudWise uses a predefined illustrative rate card and rule-based calculations to estimate infrastructure expenses.

The estimation model considers:

- Compute requirements
- Resource utilization
- Monthly operating hours
- Storage requirements
- Data transfer requirements
- Reserved resource discounts
- On-premises infrastructure expenses

### Illustrative Pricing Assumptions

| Resource / Model | Assumed Rate |
|---|---:|
| Small compute instance | ₹100/month |
| Medium compute instance | ₹200/month |
| Large compute instance | ₹400/month |
| PaaS | ₹6 per assumed pricing unit |
| SaaS | ₹150/user |
| Storage | ₹2/GB |
| Data transfer | ₹5/GB |
| On-premises infrastructure | ₹2,40,000 initial cost |
| On-premises upkeep | ₹3,000/month |

Additional simulation assumptions include:

- Monthly calculation period: 720 hours.
- Target resource utilization: 70%.
- Reserved resource discount: 40%.
- Scale-up delay: 1 hour.
- Scale-down: immediate in the simulation.

**Important:** These are illustrative project assumptions, not live pricing from AWS, Azure, Google Cloud, or other cloud providers. Actual cloud bills may differ depending on region, provider, instance type, discounts, taxes, and usage.

---

## 🔌 API Endpoints

The backend exposes REST APIs for workload estimation, health checks, and scenario management.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks backend and database health |
| POST | `/api/estimate` | Generates workload cost estimates and recommendations |
| POST | `/api/scenarios` | Saves an estimation scenario |
| GET | `/api/scenarios` | Retrieves saved scenarios |
| GET | `/api/scenarios/:id` | Retrieves a particular scenario |
| GET | `/api/scenarios/compare` | Compares saved scenarios |

### Example: Workload Estimation

**POST** `/api/estimate`

Request body:

```json
{
  "name": "College ERP",
  "users": 800,
  "traffic": [20, 15, 12, 10, 12, 20, 35, 65, 85, 70, 55, 50, 55, 65, 75, 90, 80, 60, 45, 40, 35, 30, 25, 20],
  "storageGB": 100,
  "egressGB": 50,
  "osControl": false,
  "campusData": false,
  "readyMadeSoftware": false,
  "publicAccess": true,
  "communityShared": false,
  "shockMultiplier": 2
}
```

The API processes the workload and returns estimation and recommendation results.

---

## 📁 Project Structure

```text
CloudWise/
│
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   └── ...
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   └── ...
│   ├── package.json
│   └── .env.example
│
├── README.md
└── .gitignore
```

---

## 💻 Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Git
- Visual Studio Code
- MongoDB Atlas account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd CloudWise
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure the required environment variables.

Start the backend:

```bash
npm start
```

For development, if the project has the development script configured:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`.

Start the frontend:

```bash
npm run dev
```

Open the local application at:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

### Backend

Configure the following variables in `backend/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
FRONTEND_ORIGIN=http://localhost:5173
ROLL_NO=your_roll_number
COMMIT_SHA=your_commit_sha
```

### Frontend

Configure the following variable in `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000
```

**Security Note:** Never commit `.env` files, database passwords, or other secret credentials to GitHub.

---

## 🌍 Deployment

CloudWise uses separate deployment services for its frontend and backend.

| Component | Deployment Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Frontend Deployment – Vercel

1. Import the GitHub repository into Vercel.
2. Set the root directory to `frontend`.
3. Select Vite as the framework.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Add the `VITE_API_URL` environment variable with your deployed backend URL.
7. Deploy the application.

### Backend Deployment – Render

1. Create a new Web Service on Render.
2. Connect the GitHub repository.
3. Set the root directory to `backend`.
4. Set the build command to `npm install`.
5. Set the start command to `npm start`.
6. Add the required backend environment variables.
7. Deploy the service.

### Database – MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Configure network access.
4. Add the MongoDB connection string to Render's environment variables.

### Live Project Links

- **Frontend:** `YOUR_VERCEL_URL`
- **Backend:** `YOUR_RENDER_BACKEND_URL`
- **GitHub Repository:** `YOUR_GITHUB_REPOSITORY_URL`

---

## 🔮 Limitations and Future Enhancements

CloudWise currently uses predefined pricing assumptions and rule-based calculations. Its results are intended for estimation and educational planning, not as guaranteed production cloud quotes.

Potential future improvements include:

- Integration with live AWS, Azure, and Google Cloud pricing APIs.
- More detailed regional pricing comparisons.
- Machine-learning-based workload forecasting.
- Historical usage analysis and predictive cost alerts.
- Advanced resource allocation recommendations.
- Actual carbon-emission estimation using provider-specific data.
- User authentication and personalized dashboards.
- More detailed performance and reliability analysis.

---

## 🎯 Project Objective

CloudWise aims to bridge the gap between application requirements and cloud infrastructure planning by providing a simple, interactive, and understandable cost optimization platform.

It helps developers explore infrastructure choices before deployment and make more informed decisions about scalability, cost, and resource utilization.

---

## 👩‍💻 Contributors

**Developed as a cloud computing project.**

Contributions, suggestions, and feedback are welcome.

---

**CloudWise – Estimate Smart. Scale Smart. Save Smart.** ☁️
