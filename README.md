# Ekrida – Gamified Learning Platform

Ekrida is a state-of-the-art, modern full-stack gamified learning application built with the MERN stack (MongoDB, Express, React, Node.js), styled with Tailwind CSS and Framer Motion.

## 🚀 Features

- **Authentication System**: JWT auth, bcrypt password hashing, role-based access control (Student / Admin).
- **Student Dashboard**: Welcome banner, XP progress bar, coins counter, 7-day login streak, daily challenge card, quick play games.
- **KBC Millionaire Challenge**: 15 progressive reward tiers, 3 lifelines (50-50, Audience Poll modal, Skip Question).
- **Mental Ability & Logic Suite**: Number series, Logical reasoning, Coding-decoding, Blood relations, Direction sense, Puzzles.
- **Interactive Game Modes**: Logic Crossword Puzzle, 3D Memory Card Match, Drag & Drop matching.
- **Gamification Mechanics**: XP engine, auto level-up, coins wallet, badges, achievements, daily facts.
- **Global Leaderboard**: Daily, Weekly, Monthly, and Overall rankings with Top 3 podium display.
- **Certificates**: Instant downloadable PDF certificates with verification code.
- **Admin Panel**: Visual platform metrics, user moderation, category & quiz builder, question bank manager.

---

## 🛠️ Technology Stack

- **Frontend**: React 18 (Vite), Tailwind CSS, Framer Motion, React Router v6, Axios, Lucide Icons, jsPDF.
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Helmet, Express Rate Limit, Multer.
- **Database**: MongoDB & Mongoose ODM (with automatic failover to `mongodb-memory-server` if local MongoDB is not running).

---

## 🔑 Pre-Seeded Demo Credentials

The platform comes pre-seeded with sample quizzes, games, categories, facts, challenges, and demo accounts:

- **Student Login**: `student@ekrida.com` / `Password123!`
- **Admin Login**: `admin@ekrida.com` / `AdminPass123!`

*(Quick 1-click login buttons are also available on the Login screen!)*

---

## ⚡ Quick Start Instructions

1. **Install Dependencies**:
```bash
npm run install:all
```

2. **Run Application in Development Mode**:
```bash
npm run dev
```

3. **Access Application**:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000/api](http://localhost:5000/api)
