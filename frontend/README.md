# Task Manager Frontend

This is a React frontend built to work with the backend API in the parent folder.

## Setup

1. Open a terminal in `frontend`
2. Run `npm install`
3. Run `npm run dev`

## API contract

- `POST /api/v1/auth/register` to register a new user
- `POST /api/v1/auth/login` to log in and receive a JWT token
- `GET /api/v1/tasks` to fetch tasks
- `POST /api/v1/tasks` to create a task
- `PUT /api/v1/tasks/:id` to update a task
- `DELETE /api/v1/tasks/:id` to remove a task

The app stores JWT in `localStorage` and sends it in the `Authorization: Bearer <token>` header.

## Notes

- The frontend validates input before sending requests.
- The dashboard is protected and requires a valid JWT.
- Errors and success messages are shown from API responses.
