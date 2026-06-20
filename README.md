# 🚀 Madhanika — MERN Stack Portfolio

A full-stack developer portfolio built with the MERN stack (MongoDB, Express, React, Node.js) and styled with Tailwind CSS v3.

---

## 📁 Project Structure

```
portfolio/
├── client/          → Vite + React frontend (Tailwind CSS v3)
└── server/          → Node.js + Express backend (MongoDB)
```

---

## ⚙️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18 + Vite                     |
| Styling   | Tailwind CSS v3 (JetBrains Mono)    |
| Backend   | Node.js + Express.js                |
| Database  | MongoDB + Mongoose                  |

---

## 🛠 Setup & Run

### 1. Backend Server

```bash
cd server
npm install
node server.js
```

> Server runs at `http://localhost:5000`

**Environment Variables** (`server/.env`):
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
```

> To connect Atlas later, replace `MONGODB_URI` with your Atlas connection string.

---

### 2. Frontend Client

```bash
cd client
npm install
npm run dev
```

> Frontend runs at `http://localhost:5173`

---

## 🌐 API Endpoints

| Method | Route           | Description              |
|--------|-----------------|--------------------------|
| POST   | /api/contact    | Submit contact form      |
| GET    | /               | Health check             |

### POST `/api/contact` Body
```json
{
  "name": "string",
  "email": "string",
  "message": "string"
}
```

---

## 📦 Features

- ✅ Typewriter hero animation
- ✅ Animated count-up stats (IntersectionObserver)
- ✅ Vertical timeline experience section
- ✅ 3-col responsive project grid
- ✅ TechStack tab switcher with skill bars
- ✅ Contact form → MongoDB via Express API
- ✅ Terminal-style success message
- ✅ Mobile responsive + hamburger menu
- ✅ Smooth scroll navigation
- ✅ Corner bracket photo decoration
- ✅ Grid dot background pattern

---

## 🎨 Design Tokens

| Token          | Value     |
|----------------|-----------|
| `accent`       | `#00e5ff` |
| `dark`         | `#0a0a0a` |
| `dark-card`    | `#111111` |
| `dark-surface` | `#141414` |
| Font           | JetBrains Mono |

---

## 📸 Assets

- Place your photo at `client/public/me.jpg`
- Place your resume at `client/public/resume.pdf`
