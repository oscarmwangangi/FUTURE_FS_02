# Mini CRM — Client Lead Management System

A full-stack CRM application built with **React**, **Express**, and **MySQL**.

---

## Project Structure

```
mini-crm/
├── client/          # React frontend (Vite + Tailwind)
├── server/          # Express backend (REST API)
└── README.md
```

---

## Prerequisites

Make sure you have these installed before you start:

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://www.npmjs.com/) v9 or higher
- [MySQL](https://dev.mysql.com/downloads/) v8 or higher

---

## 1. Database Setup

### Start MySQL and log in

```bash
mysql -u root -p
```

### Create the schema and tables

```sql
CREATE SCHEMA IF NOT EXISTS `client-lead-management-system`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `client-lead-management-system`;

CREATE TABLE users (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('admin', 'agent') NOT NULL DEFAULT 'agent',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE leads (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(150) NOT NULL UNIQUE,
  phone       VARCHAR(30)  DEFAULT NULL,
  company     VARCHAR(150) DEFAULT NULL,
  source      ENUM('Website','Referral','LinkedIn','Cold Outreach','Event','Other') NOT NULL DEFAULT 'Other',
  status      ENUM('New','Contacted','Converted') NOT NULL DEFAULT 'New',
  assigned_to INT UNSIGNED DEFAULT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE notes (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  lead_id    INT UNSIGNED NOT NULL,
  user_id    INT UNSIGNED DEFAULT NULL,
  body       TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE lead_status_history (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  lead_id     INT UNSIGNED NOT NULL,
  changed_by  INT UNSIGNED DEFAULT NULL,
  old_status  ENUM('New','Contacted','Converted') DEFAULT NULL,
  new_status  ENUM('New','Contacted','Converted') NOT NULL,
  changed_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (lead_id)    REFERENCES leads(id)  ON DELETE CASCADE,
  FOREIGN KEY (changed_by) REFERENCES users(id)  ON DELETE SET NULL
);
```

---

## 2. Server Setup (Express)

### Navigate to the server folder

```bash
cd server
```

### Install dependencies

```bash
npm install
```

### Create the environment file

Create a `.env` file in the `server/` folder:

```env
# Server
PORT=5000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=client-lead-management-system

# Auth
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

> **Never commit your `.env` file.** Make sure it is listed in `.gitignore`.

### Start the server

```bash
# Development (with auto-restart)
npm run dev

# Production
npm start
```

The API will be running at: `http://localhost:5000`

---

## 3. Client Setup (React)

### Open a new terminal and navigate to the client folder

```bash
cd client
```

### Install dependencies

```bash
npm install
```

### Create the environment file

Create a `.env` file in the `client/` folder:

```env
VITE_API_URL=http://localhost:5000
```

### Start the development server

```bash
npm run dev
```

The app will be running at: `http://localhost:5173`

---

## 4. Running Both Together

You can run both the client and server at the same time by opening **two terminals**:

**Terminal 1 — Server:**
```bash
cd server
npm run dev
```

**Terminal 2 — Client:**
```bash
cd client
npm run dev
```

Or install `concurrently` in the root and run them with one command:

```bash
# From the root folder
npm install concurrently --save-dev
```

Add this to your root `package.json`:

```json
{
  "scripts": {
    "dev": "concurrently \"cd server && npm run dev\" \"cd client && npm run dev\""
  }
}
```

Then just run:

```bash
npm run dev
```

---

## 5. API Endpoints

| Method | Endpoint                  | Description              | Auth |
|--------|---------------------------|--------------------------|------|
| POST   | `/api/auth/register`      | Register a new user      | No   |
| POST   | `/api/auth/login`         | Login and get token      | No   |
| GET    | `/api/leads`              | Get all leads            | Yes  |
| POST   | `/api/leads`              | Create a new lead        | Yes  |
| PUT    | `/api/leads/:id`          | Update a lead            | Yes  |
| DELETE | `/api/leads/:id`          | Delete a lead            | Yes  |
| GET    | `/api/leads/:id/notes`    | Get notes for a lead     | Yes  |
| POST   | `/api/leads/:id/notes`    | Add a note to a lead     | Yes  |

---

## 6. Environment Variables Reference

### Server (`server/.env`)

| Variable        | Description                        | Example                   |
|-----------------|------------------------------------|---------------------------|
| `PORT`          | Port the Express server runs on    | `5000`                    |
| `DB_HOST`       | MySQL host                         | `localhost`               |
| `DB_PORT`       | MySQL port                         | `3306`                    |
| `DB_USER`       | MySQL username                     | `root`                    |
| `DB_PASSWORD`   | MySQL password                     | `yourpassword`            |
| `DB_NAME`       | Database/schema name               | `client-lead-management-system` |
| `JWT_SECRET`    | Secret key for signing JWT tokens  | `some_random_long_string` |
| `JWT_EXPIRES_IN`| Token expiry duration              | `7d`                      |

### Client (`client/.env`)

| Variable        | Description              | Example                        |
|-----------------|--------------------------|--------------------------------|
| `VITE_API_URL`  | Base URL of the backend  | `http://localhost:5000`        |

---

## 7. Common Issues

**MySQL connection refused**
- Make sure MySQL is running: `sudo service mysql start` (Linux) or start it from MySQL Workbench/MAMP (Mac/Windows)
- Double-check `DB_USER` and `DB_PASSWORD` in your `.env`

**Port already in use**
- Change `PORT` in `server/.env` to another port (e.g. `5001`) and update `VITE_API_URL` in `client/.env` accordingly

**CORS errors in the browser**
- Make sure your Express server has CORS enabled and the origin matches `http://localhost:5173`

```js
// server/index.js
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
```

---

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | React, Vite, Tailwind CSS, Axios, React Router |
| Backend  | Node.js, Express        |
| Database | MySQL 8                 |
| Auth     | JWT (JSON Web Tokens)   |

---

## License

MIT