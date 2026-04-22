# Task Manager App

## 🚀 Project Overview

This project is a scalable REST API with Authentication and Role-Based Access Control, along with a basic React frontend to interact with the APIs.

---

## 🛠 Tech Stack

- Backend: Node.js, Express.js
- Database: MongoDB (Atlas)
- Frontend: React.js
- Authentication: JWT

---

## 🔐 Features

### Backend

- User Registration & Login (JWT Authentication)
- Password hashing using bcrypt
- Role-based access (User/Admin)
- Task CRUD APIs
- Input validation (express-validator)
- Error handling & proper status codes
- API versioning (/api/v1)

### Frontend

- Register & Login UI
- Protected Dashboard (JWT required)
- Create, view, delete tasks
- API integration using Axios

---

## 📦 API Endpoints

### Auth

- POST /api/v1/auth/register
- POST /api/v1/auth/login

### Tasks

- GET /api/v1/tasks
- POST /api/v1/tasks
- PUT /api/v1/tasks/:id
- DELETE /api/v1/tasks/:id

---

## ⚙️ Setup Instructions

### 1. Clone Repo

git clone https://github.com/Shrutiy35/Task-Manager

---

### 2. Backend Setup

cd backend
npm install

Create `.env` file:
MONGO_URI=your_mongodb_uri  
JWT_SECRET=your_secret  
PORT=5000

Run:
npm run dev

Backend runs on:
http://localhost:5000

---

### 3. Frontend Setup

cd frontend
npm run dev

Frontend runs on:
http://localhost:5173

---

## 📬 API Testing

Import the provided Postman collection:
`postman_collection.json`

---

## 📈 Scalability

- Microservices architecture for modular services
- Load balancing for high traffic
- MongoDB scaling (replication & sharding)
