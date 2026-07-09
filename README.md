# 💪 Fitness Training Portal

A full-stack MERN web application with personalized workout schedules, progress tracking, and an admin panel. Built as a B.Tech 2nd-year mini project.

---

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Frontend   | React (Vite), Tailwind CSS, Axios, Recharts |
| Backend    | Node.js, Express.js         |
| Database   | MongoDB + Mongoose           |
| Auth       | JWT + bcryptjs               |

---

## Features

- **User Auth** — Register, Login, Logout with JWT
- **Dashboard** — Overview of BMI, today's workouts, quick links
- **Fitness Profile** — Store age, gender, height, weight, BMI, goal, level
- **Personalized Schedule** — Rule-based weekly plan (no paid API)
- **Workout Module** — Admin CRUD; users browse workouts
- **Progress Tracking** — Log weight/BMI, view line charts
- **Admin Panel** — Manage users & workouts, view stats
- **Landing Page** — Hero, Features, About, Contact, Footer

---

## Folder Structure

```
fitness-portal/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Business logic
│   ├── middleware/       # JWT auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── server.js        # Entry point
│   ├── .env.example     # Environment variable template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Navbar, Footer, PrivateRoute
│   │   ├── context/     # AuthContext (global auth state)
│   │   ├── pages/       # Landing, Login, Register, Dashboard, etc.
│   │   └── utils/       # Axios instance
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set your MONGO_URI and JWT_SECRET
npm run dev
```

Backend runs on **http://localhost:5000**

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:3000**

The Vite dev server proxies `/api` requests to the backend automatically.

---

## Environment Variables (backend/.env)

```
MONGO_URI=mongodb://localhost:27017/fitness_portal
JWT_SECRET=your_super_secret_key_here
PORT=5000
```

---

## API Endpoints

### Auth
| Method | Endpoint              | Description       | Access  |
|--------|-----------------------|-------------------|---------|
| POST   | /api/auth/register    | Register user     | Public  |
| POST   | /api/auth/login       | Login user        | Public  |
| GET    | /api/auth/me          | Get own profile   | Private |

### Users
| Method | Endpoint              | Description       | Access       |
|--------|-----------------------|-------------------|--------------|
| PUT    | /api/users/profile    | Update profile    | Private      |
| GET    | /api/users            | Get all users     | Admin only   |
| DELETE | /api/users/:id        | Delete user       | Admin only   |

### Workouts
| Method | Endpoint              | Description       | Access       |
|--------|-----------------------|-------------------|--------------|
| GET    | /api/workouts         | Get all workouts  | Private      |
| POST   | /api/workouts         | Create workout    | Admin only   |
| PUT    | /api/workouts/:id     | Update workout    | Admin only   |
| DELETE | /api/workouts/:id     | Delete workout    | Admin only   |

### Progress
| Method | Endpoint              | Description       | Access  |
|--------|-----------------------|-------------------|---------|
| GET    | /api/progress         | Get my progress   | Private |
| POST   | /api/progress         | Log weight        | Private |
| DELETE | /api/progress/:id     | Delete entry      | Private |

### Schedule
| Method | Endpoint              | Description                | Access  |
|--------|-----------------------|----------------------------|---------|
| GET    | /api/schedule         | Get my schedule            | Private |
| POST   | /api/schedule/generate| Generate personalized plan | Private |

---

## Creating an Admin Account

1. Register normally via the app.
2. Open MongoDB and update the user's `role` field to `"admin"`:

```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

---

## Schedule Logic (Rule-Based)

The schedule is generated based on:
- **Fitness Goal** (weight loss, weight gain, muscle gain)
- **BMI category** (underweight, normal, overweight, obese)
- **Available workouts** in the database matching the day's muscle group

Example (Muscle Gain / Normal BMI):
- Monday: Chest  
- Tuesday: Back  
- Wednesday: Cardio  
- Thursday: Legs  
- Friday: Shoulders  
- Saturday: Arms  
- Sunday: Rest  

---

## Database Collections

- `users` — User accounts + fitness profile
- `workouts` — Exercise library
- `progress` — Weight/BMI logs
- `schedules` — Weekly workout plan per user

---

*Built for B.Tech 2nd Year Mini Project — MERN Stack*
