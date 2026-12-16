
# Smart Study Planner

## Project Overview
Smart Study Planner is a MERN Stack web application that helps students organize their study sessions, manage reminders, and track daily learning progress.

## Technologies Used

### Frontend
- React.js
- HTML
- CSS
- JavaScript
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Features
- User Registration
- User Login
- Secure Password Hashing
- JWT Authentication
- Add Study Sessions
- View Study Sessions
- Edit Study Sessions
- Delete Study Sessions
- Mark Sessions as Completed
- Daily Study Progress
- Study Reminders

## Project Structure

```text
smart-study-planner/
|
|-- client/
|   |-- src/
|       |-- components/
|       |-- pages/
|       |-- api.js
|       |-- App.jsx
|       |-- main.jsx
|
|-- server/
|   |-- config/
|   |-- models/
|   |-- routes/
|   |-- middleware/
|   |-- server.js
|   |-- .env
|
|-- README.md
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Run Backend

```bash
cd server
npm install
node server.js
```

### 3. Run Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

### 4. Open Application

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/sessions | Get Sessions |
| POST | /api/sessions | Add Session |
| PATCH | /api/sessions/:id | Update Session |
| DELETE | /api/sessions/:id | Delete Session |
| GET | /api/sessions/progress/daily | Daily Progress |
| GET | /api/sessions/reminders | Reminders |

## Project Status
Frontend and Backend Development Completed.

## screenshots

