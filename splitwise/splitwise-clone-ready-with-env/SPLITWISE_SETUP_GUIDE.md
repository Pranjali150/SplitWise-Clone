# Splitwise Clone – Setup Guide

This project is a Splitwise-like expense sharing app with **React (frontend)**, **Node/Express (backend)**, and **MySQL (database)**.

---

## ⚙️ Prerequisites
- Node.js 18+ or 20+ → https://nodejs.org
- MySQL 8.x (running locally)
- VS Code (recommended)

---

## 🚀 Step 1: Database Setup
```bash
mysql -u root -p
```
Inside MySQL:
```sql
CREATE DATABASE splitwise CHARACTER SET utf8mb4;
USE splitwise;
SOURCE splitwise-clone/server/schema.sql;
```

---

## 🚀 Step 2: Backend Setup
```bash
cd splitwise-clone/server
npm install

# Copy env file
cp .env.example .env   # (Windows: copy .env.example .env)

# Edit .env with your MySQL details:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=splitwise
JWT_SECRET=super-secret
PORT=5001

# Run server
npm run dev
```
Now backend runs at `http://localhost:5001/api`.

---

## 🚀 Step 3: Frontend Setup
```bash
cd ../client
npm install

# Copy env file
cp .env.example .env   # (Windows: copy .env.example .env)

# Edit .env
VITE_API_URL=http://localhost:5001/api

# Run frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🎯 Step 4: Usage
- **Sign up** a new user → auto login
- Add **Friends**, create **Groups**
- Add **Expenses** with splits & receipts
- **Dashboard** shows totals
- **Settle Up** balances
- Export **Reports** as CSV/PDF

---

## 🛠 Troubleshooting
- **MySQL errors** → Check `.env` DB creds and service running
- **Port in use** → Change `PORT` in `.env`
- **Uploads fail** → Create `server/uploads` folder if missing
- **Auth issues** → Ensure frontend `VITE_API_URL` points to backend

---

Enjoy using your Splitwise Clone 🎉
