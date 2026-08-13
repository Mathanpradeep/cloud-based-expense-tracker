# Cloud-Based Expense Tracker ☁️💳

A modern, full-stack web application designed for tracking personal and group expenses with a scalable cloud-ready architecture. Built as a college cloud computing project.

---

## 🌟 Key Features

- **📊 Interactive Dashboard**: Visual summary of monthly expenses, budget breakdown, and spending category trends powered by Recharts.
- **➕ Expense Management**: Quick form to log expenses with category tags, notes, dates, and payment methods.
- **📄 Detailed Transaction List**: Searchable, filterable, and printable expense log.
- **👤 User Profile & Settings**: Profile customization and cloud storage quota visualization.
- **🔐 Authentication Views**: User login and registration screens configured for auth flow.
- **🌐 RESTful Express API**: Decoupled backend architecture modularized for future cloud DB (e.g. Firebase, AWS DynamoDB, MongoDB Atlas) integration.

---

## 🏗️ Project Architecture

```text
Cld Exp Trk/
├── backend/                  # Node.js & Express API Server
│   ├── src/
│   │   ├── controllers/      # Request handlers & logic
│   │   ├── routes/           # API Endpoints (/api/expenses, /api/auth)
│   │   └── config/           # Environment & database configs
│   ├── .env.example          # Sample environment settings
│   ├── package.json          # Backend dependencies & scripts
│   └── server.js             # Express application entry point
│
├── frontend/                 # React + Vite + Tailwind CSS App
│   ├── src/
│   │   ├── components/       # Reusable components (Navbar, Sidebar, Cards, Table)
│   │   ├── pages/            # Page views (Dashboard, AddExpense, Expenses, Profile, etc.)
│   │   ├── App.jsx           # React Router configuration
│   │   └── main.jsx          # Vite application entry point
│   ├── .env.example          # Sample client environment settings
│   ├── index.html            # Main HTML document
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   ├── vite.config.js        # Vite build tool configuration
│   └── package.json          # Frontend dependencies & scripts
│
├── .gitignore                # Git ignore rules for node_modules, .env, and dist
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.x or higher)
- `npm` (v8.x or higher)

---

### 1. Setting Up the Backend Server

```bash
cd backend
npm install
npm run dev
```

The Express API server will start on `http://localhost:5000`.

- **Health Check API**: `http://localhost:5000/api/health`
- **Expenses API**: `http://localhost:5000/api/expenses`

---

### 2. Setting Up the Frontend Client

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

The React Vite application will launch locally at `http://localhost:5173`.

---

## 🔒 Environment Variables

Both frontend and backend rely on standard `.env` configuration. Sample setup templates are included:

- **Backend**: `backend/.env.example` -> copy to `backend/.env`
- **Frontend**: `frontend/.env.example` -> copy to `frontend/.env`

> ⚠️ **Security Notice**: Never commit `.env` files or API secrets into source code repositories.

---

## ☁️ Cloud Computing Relevance (College Project Scope)

This project demonstrates core cloud software engineering principles:
1. **Stateless Backend**: Decoupled Express API designed for horizontal container scaling (e.g. AWS ECS, Google Cloud Run, Azure App Service).
2. **Modular Microservice Readiness**: Auth and Expense controllers isolated to permit microservice split.
3. **Cloud Storage & Database Pluggability**: Prepared architecture for Firebase Firestore, AWS S3, or MongoDB Cloud deployment.

---

## 🛠️ Built With

- **Frontend**: React 18, Vite, Tailwind CSS, React Router DOM, Recharts, Lucide React Icons
- **Backend**: Node.js, Express.js, Cors, Dotenv
