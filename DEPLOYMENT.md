# 🚀 Responsive Portfolio — Production Deployment & Cloud Architecture Guide (Day 19)

A complete, production-ready guide to pushing this full-stack portfolio to **GitHub**, deploying the **React frontend to Vercel**, hosting the **Express backend on Render**, connecting a **cloud-hosted MySQL database**, and executing live end-to-end verification.

---

## 🏗️ System Architecture Overview

```
[User Browser]
      │
      ▼
[Vercel Global CDN Edge]  ──> Serves Vite/React 19 SPA (HTML, CSS, JS, Assets)
      │
      ▼ (HTTPS REST API /api/* via Axios)
[Render Cloud Web Service] ──> Express.js 5 Backend (Rate Limiting, Helmet, Validation)
      │
      ▼ (Secure Parameterized Queries over SSL)
[Hosted MySQL Database]    ──> Aiven / PlanetScale / Railway / Clever Cloud
                              └─ table: contact_messages
```

---

## 🛡️ Step 1: Security & Secrets Protection

Before committing anything to GitHub:
1. Verify that `.gitignore` at the project root, frontend, and backend folders ignore all `.env` files:
   - `.env`
   - `.env.*`
2. **Never commit passwords, database connection strings, or production API keys.**
3. Reference templates have been prepared for production:
   - Frontend: `frontend/.env.production.example`
   - Backend: `backend/.env.production.example`

---

## 🐙 Step 2: Initialize & Push Project to GitHub

If Git is not installed locally on Windows, download and install Git from [git-scm.com](https://git-scm.com/download/win), then execute from the project root (`d:\portfolio1\responsive-portfolio`):

```bash
# 1. Initialize Git repository
git init -b main

# 2. Stage all non-ignored project files
git add .

# 3. Create your initial commit
git commit -m "feat: complete full-stack responsive portfolio (Days 1-19)"

# 4. Link to your GitHub repository (replace with your repository URL)
git remote add origin https://github.com/your-username/responsive-portfolio.git

# 5. Push to GitHub main branch
git push -u origin main
```

---

## 🗄️ Step 3: Configure Cloud-Hosted MySQL Database

To make the contact form persist messages in production without relying on localhost, provision a free hosted MySQL instance:

### Option A: Aiven (Recommended - Free Tier Available)
1. Sign up at [aiven.io](https://aiven.io/).
2. Create a new service: select **MySQL** (Free plan available).
3. Note your connection details:
   - **Host** (e.g. `mysql-xxxx.aivencloud.com`)
   - **Port** (e.g. `12345`)
   - **User** (e.g. `avnadmin`)
   - **Password** (generated secure password)
   - **Database** (`defaultdb` or `portfolio_db`)
4. Open the SQL query console in Aiven or connect via MySQL Workbench and run:
   ```sql
   CREATE DATABASE IF NOT EXISTS `portfolio_db`;
   USE `portfolio_db`;

   CREATE TABLE IF NOT EXISTS `contact_messages` (
     `id` INT AUTO_INCREMENT PRIMARY KEY,
     `full_name` VARCHAR(150) NOT NULL,
     `email` VARCHAR(255) NOT NULL,
     `subject` VARCHAR(255) NOT NULL,
     `message` TEXT NOT NULL,
     `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     INDEX `idx_created_at` (`created_at`),
     INDEX `idx_email` (`email`)
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
   ```

---

## ☁️ Step 4: Deploy Express Backend to Render

1. Sign up / Log in to [render.com](https://render.com/).
2. Click **New +** > **Web Service**.
3. Connect your GitHub repository (`responsive-portfolio`).
4. Configure the Web Service settings:
   - **Name:** `alex-portfolio-backend`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
5. Click **Environment Variables** and add the following keys:
   | Key | Value | Description |
   |---|---|---|
   | `NODE_ENV` | `production` | Enables production security & logging mode |
   | `PORT` | `5000` | Port bound by Express |
   | `CLIENT_URL` | `https://your-portfolio.vercel.app` | Production frontend domain for strict CORS |
   | `DB_HOST` | `your-mysql-hostname` | Cloud MySQL host |
   | `DB_USER` | `your-db-user` | Cloud MySQL username |
   | `DB_PASSWORD` | `your-db-password` | Cloud MySQL password |
   | `DB_NAME` | `portfolio_db` | Target database name |
   | `DB_PORT` | `3306` (or Aiven port) | MySQL port |
6. Click **Create Web Service**.
7. Render will build and deploy the backend. Once active, your service URL will look like:
   `https://alex-portfolio-backend.onrender.com`
8. Verify backend health in your browser:
   `https://alex-portfolio-backend.onrender.com/api/health`
   Should return:
   ```json
   {
     "success": true,
     "service": "portfolio-backend-api",
     "status": "operational",
     "database": {
       "connected": true,
       "message": "Database connection established successfully"
     }
   }
   ```

---

## ⚡ Step 5: Deploy React Frontend to Vercel

1. Sign up / Log in to [vercel.com](https://vercel.com/).
2. Click **Add New...** > **Project**.
3. Import your GitHub repository (`responsive-portfolio`).
4. Configure the Project settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Expand **Environment Variables** and add:
   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://alex-portfolio-backend.onrender.com/api` |
6. Click **Deploy**.
7. Vercel will install dependencies, build chunks, and assign a production URL (e.g. `https://alex-portfolio.vercel.app`).
8. Return to Render and update the `CLIENT_URL` environment variable if your Vercel URL has changed, then trigger a quick redeploy.

---

## 🧪 Step 6: Live Production Verification Checklist

1. [ ] **Homepage & Assets:** Open your Vercel domain (`https://your-portfolio.vercel.app`). Check that all fonts, icons, avatars, and project thumbnails render with HTTP 200.
2. [ ] **Dark / Light Mode:** Click the sun/moon button in the navbar. Ensure all styles, cards, and text contrast adjust smoothly.
3. [ ] **Navigation & Anchors:** Click each navigation link (About, Skills, Projects, Education, Certificates, Contact). Verify smooth scroll and mobile menu drawer close behavior.
4. [ ] **Resume Download:** Click **Resume** in the navbar. Verify browser triggers download of `Alex_Morgan_Resume.pdf`.
5. [ ] **API Health Live Check:** Visit `https://your-backend.onrender.com/api/health` directly; verify `status: "operational"` and `connected: true`.
6. [ ] **Contact Form Live Submission:**
   - Scroll to `#contact` on the live Vercel site.
   - Enter your name, email, subject, and a message (>20 characters).
   - Click **Send Message**.
   - Verify the spinner appears, the button is disabled, and the green "Message Received" confirmation banner appears.
7. [ ] **Database Persistence Verification:**
   - In Aiven / MySQL console, run:
     ```sql
     USE portfolio_db;
     SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 5;
     ```
   - Verify your submission appears with the correct timestamp and matching data.
