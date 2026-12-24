# Campus Facility Complaint Management System

**Full Stack Development (FSD3) – MT2 Practical Examination**

- **Student Name:** Aaryan Singhal
- **Roll Number:** `2500320100011`

A full-stack MERN web application that allows students to submit campus facility complaints and enables viewing, searching, filtering, status tracking, and deletion of complaints through REST APIs backed by MongoDB.

---

## Tech Stack

- **Frontend:** React.js (Vite), React Router, Fetch API, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose (`CampusComplaintDB` → `complaints` collection)

---

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   │   ├── _redirects
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## Features

### Module 1: Submit Complaint
- Form with validation for `studentName`, `rollNumber`, `email`, `category`, `location`, and `description`
- Supported categories: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other`
- Initial complaint status is automatically set to `Pending`

### Module 2: View and Manage Complaints
- Dashboard with live complaint counts (`Total`, `Pending`, `In Progress`, `Resolved`) and recent complaints
- Table view of all submitted complaints
- Search complaints by roll number (case-insensitive)
- Filter complaints by category and status
- View full complaint details page with timestamps (`createdAt`, `updatedAt`)
- Update complaint status (`Pending`, `In Progress`, `Resolved`)
- Delete complaints with confirmation

---

## REST API Endpoints

### Complaint APIs
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `POST` | `/api/complaints` | Submit a new complaint (status defaults to `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get complaint details by ID |
| `PUT` | `/api/complaints/:id` | Update complaint details or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |

### Dashboard API
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/api/dashboard` | Get complaint statistics (`total`, `pending`, `inProgress`, `resolved`) |

### Health Check
| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/api/health` | API health check |

---

## Database Schema

- **Database:** `CampusComplaintDB`
- **Collection:** `complaints`
- **Fields:**
  - `studentName` (`String`, required)
  - `rollNumber` (`String`, required)
  - `email` (`String`, required, validated)
  - `category` (`String`, required, enum)
  - `location` (`String`, required)
  - `description` (`String`, required)
  - `status` (`String`, enum: `Pending` | `In Progress` | `Resolved`, default: `Pending`)
  - `createdAt`, `updatedAt` (managed automatically via `timestamps: true`)

---

## Local Setup & Execution

### Prerequisites
- Node.js (v18+)
- MongoDB (local instance or MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your MongoDB connection string:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
CLIENT_URL=http://localhost:5173
```
Start the backend server:
```bash
npm run dev   # development (nodemon)
# or
npm start     # production
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```
Update `frontend/.env` (defaults to `http://localhost:5000/api` if omitted):
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend dev server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## Deployment on Render

### Backend (Web Service)
- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI`: Your MongoDB Atlas connection string
  - `CLIENT_URL`: Your deployed Render frontend URL (e.g., `https://your-frontend.onrender.com`)

### Frontend (Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL`: Your deployed Render backend API URL (e.g., `https://your-backend.onrender.com/api`)
- **SPA Rewrite:** `public/_redirects` is already included (`/* /index.html 200`).
