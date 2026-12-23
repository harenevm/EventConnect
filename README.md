# EventConnect

A campus event platform where organizers publish events and students browse them in one place.

## Features

- Student sign-up and login
- Organizer login
- Event posting with title, description, image and external registration link
- Event listing for students, newest first

## Tech stack

- **Frontend:** React 18, React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express, Multer
- **Database:** MySQL (`mysql2`)

## Prerequisites

- Node.js 20 or later
- MySQL Server

## Setup

### 1. Clone

```bash
git clone https://github.com/harenevm/EventConnect.git
cd EventConnect
```

### 2. Create the database

```sql
CREATE DATABASE IF NOT EXISTS eventconnect;
USE eventconnect;

CREATE TABLE events (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255),
    description TEXT,
    image_path  VARCHAR(255),
    link        VARCHAR(255),
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE students (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE organizers (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Organizers have no sign-up page, so add one manually
INSERT INTO organizers (email, password) VALUES ('organizer@example.com', 'change-me');
```

### 3. Start the backend

Set your MySQL username and password in `backend/backend/server.js`.

```bash
cd backend/backend
npm install
node server.js
```

The API runs on `http://localhost:5000`. Use `server.js`: `npm start` runs `index.js`, whose routes do not match the frontend.

### 4. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend/frontend
npm install
npm start
```

Open `http://localhost:3000`.

## API

| Method | Route | Purpose |
|---|---|---|
| POST | `/student/signup` | Register a student |
| POST | `/student/login` | Student login |
| POST | `/organizer/login` | Organizer login |
| POST | `/organizer/upload-event` | Create an event (multipart form) |
| GET | `/events` | List events |

## Known limitations

- Passwords are stored in plain text.
- Database credentials are hard-coded.
- Dashboards and the upload route have no authentication checks.
- Registration happens through external links; the app does not record attendees.
