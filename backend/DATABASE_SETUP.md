# Database Setup & Configuration Guide (Day 13)

This guide documents the MySQL database configuration and execution steps for `portfolio_db`.

---

## 1. Environment Configuration

Verify your `backend/.env` file has the appropriate credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=portfolio_db
DB_PORT=3306
```

---

## 2. SQL Schema (`src/config/schema.sql`)

The schema defines the `portfolio_db` database and the `contact_messages` table:

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS `portfolio_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `portfolio_db`;

-- Create contact_messages table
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

## 3. How to Execute the SQL Schema

### Option A: MySQL CLI (Recommended)

From the project root:

```bash
# In Command Prompt or PowerShell (enter password when prompted)
mysql -u root -p < d:\portfolio1\responsive-portfolio\backend\src\config\schema.sql
```

Or from inside MySQL client:

```sql
source d:/portfolio1/responsive-portfolio/backend/src/config/schema.sql;
```

---

### Option B: Automatic Server Initialization

The backend server is equipped with automatic schema verification (`initDatabase` in `src/config/db.js`). As soon as MySQL is running on `localhost:3306`, starting the server will automatically create `portfolio_db` and the `contact_messages` table without needing manual commands:

```bash
cd backend
npm run dev
```

---

### Option C: phpMyAdmin / MySQL Workbench / DBeaver

1. Open your MySQL GUI client (e.g. phpMyAdmin, MySQL Workbench, DBeaver).
2. Open or paste the contents of `backend/src/config/schema.sql`.
3. Click **Execute** / **Run**.

---

## 4. Verifying Table Creation in MySQL

To verify in MySQL CLI:

```sql
USE portfolio_db;
SHOW TABLES;
DESCRIBE contact_messages;
```

Expected output:

| Field | Type | Null | Key | Default | Extra |
|---|---|---|---|---|---|
| id | int | NO | PRI | NULL | auto_increment |
| full_name | varchar(150) | NO | | NULL | |
| email | varchar(255) | NO | MUL | NULL | |
| subject | varchar(255) | NO | | NULL | |
| message | text | NO | | NULL | |
| created_at | timestamp | YES | MUL | CURRENT_TIMESTAMP | |

---

## 5. Security & Architecture Notes

- **Parameterized Queries:** All SQL statements in `src/models/contactModel.js` use prepared statements (`?` placeholders) with `pool.execute()` to prevent SQL injection attacks.
- **Connection Pooling:** Uses `mysql2/promise` with 10 max connections, keepAlive enabled, and automatic idle cleanup.
- **Resilience:** If MySQL is offline, the backend returns clear diagnostic errors at `GET /api/health` and safely logs contact inquiries so no messages are lost.
