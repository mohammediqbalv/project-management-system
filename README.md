# Project Management System

## Objective

The Project Management System is a web-based application developed to help organizations manage projects, users, and tasks efficiently. The system allows administrators to create projects, assign tasks to developers, monitor project progress, track activities, and generate analytics reports. Developers can view assigned tasks, update task status, and manage their profiles.

---

## Tech Stack

### Backend

* FastAPI (Python)
* PostgreSQL
* SQLAlchemy ORM
* JWT Authentication
* Alembic Migrations

### Frontend

* Next.js
* React.js
* Axios

### Tools

* Swagger UI
* Postman
* Docker (Optional)

---

## Features

### Authentication & Authorization

* JWT-based Login
* Role-Based Access Control (Admin / Developer)

### User Management

* Create Users
* List Users
* Update Users
* Delete Users

### Project Management

* Create Projects
* Update Projects
* Delete Projects
* View Projects

### Task Management

* Create Tasks
* Assign Tasks to Developers
* Update Task Status
* Delete Tasks
* Filter Tasks

### Project Members

* Assign Users to Projects
* View Project Assignments

### Profile Management

* View Profile
* Update Profile
* Change Password

### Analytics Dashboard

* Total Users
* Total Projects
* Total Tasks
* Completed Tasks
* Pending Tasks
* Completion Rate
* Top Developers Analytics

### Project Progress Tracking

* Project-wise Progress Percentage
* Task Completion Monitoring

### Activity Logs

* Track User Activities
* Monitor System Actions

---

## Architecture

The application follows a layered architecture:

Frontend (Next.js)
↓
REST API (FastAPI)
↓
Business Logic Layer
↓
SQLAlchemy ORM
↓
PostgreSQL Database

### Layers

* API Layer
* Service Layer
* Database Layer
* Authentication Layer
* Analytics Layer

---

## Database Tables

### Users

| Column   | Type    |
| -------- | ------- |
| id       | Integer |
| name     | String  |
| email    | String  |
| password | String  |
| role     | String  |

### Projects

| Column      | Type    |
| ----------- | ------- |
| id          | Integer |
| name        | String  |
| description | Text    |
| created_by  | Integer |

### Tasks

| Column      | Type    |
| ----------- | ------- |
| id          | Integer |
| title       | String  |
| description | Text    |
| status      | String  |
| project_id  | Integer |
| assigned_to | Integer |
| due_date    | Date    |

### Project Members

| Column     | Type    |
| ---------- | ------- |
| id         | Integer |
| project_id | Integer |
| user_id    | Integer |

### Activity Logs

| Column     | Type     |
| ---------- | -------- |
| id         | Integer  |
| user_name  | String   |
| action     | String   |
| created_at | DateTime |

---

## Setup Instructions

### Backend Setup

```bash
cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

---

## API Documentation URL

Swagger Documentation:

```text
http://127.0.0.1:8000/docs
```

ReDoc Documentation:

```text
http://127.0.0.1:8000/redoc
```

---

## Screenshots

### Admin Dashboard

(Add Screenshot)

### User Management

(Add Screenshot)

### Project Management

(Add Screenshot)

### Task Management

(Add Screenshot)

### Analytics Dashboard

(Add Screenshot)

### Project Progress Dashboard

(Add Screenshot)

### Activity Logs

(Add Screenshot)

### Developer My Tasks

(Add Screenshot)

### Profile Management

(Add Screenshot)

---

## Author

**Mohammed Iqbal**

MCA Student

APJ Abdul Kalam Technological University (KTU)

Batch: 2024–2026

GitHub: mohammediqbalv
