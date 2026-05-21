# MERN Todo App

A full-stack Todo application built using the MERN stack that allows users to manage tasks with basic CRUD functionality.

## Features

- Add new todos
- Edit existing todos
- Save updated todos
- Delete todos
- Store todos in MongoDB
- Frontend and backend integration using REST APIs

## Tech Stack

### Frontend

- React
- CSS
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```txt
todo-app/
├── client/
├── server/
```

## Installation and Setup

Clone the repository:

```bash
git clone <your-repo-link>
```

Move into project folder:

```bash
cd todo-app
```

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd ../server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start backend:

```bash
npm run dev
```

Start frontend:

```bash
cd client
npm run dev
```

## API Endpoints

Base URL:

```txt
/api/v1/todos
```

| Method | Endpoint               | Description                        |
| ------ | ---------------------- | ---------------------------------- |
| POST   | /api/v1/todos          | Add a new todo                     |
| GET    | /api/v1/todos          | Fetch all todos                    |
| DELETE | /api/v1/todos/:id      | Delete a todo                      |
| PATCH  | /api/v1/todos/:id      | Toggle completed/incomplete status |
| PATCH  | /api/v1/todos/:id/edit | Edit and save a todo               |

## Future Improvements

- User authentication
- Search and filtering
- Due dates and categories
