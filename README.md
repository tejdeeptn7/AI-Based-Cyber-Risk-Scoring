
# Cyber Risk Scoring Platform

This repository contains a full-stack cyber risk scoring application with:
- FastAPI backend (`backend/`)
- React + Vite frontend (`frontend/`)
- AI/ML scoring and PostgreSQL persistence

## Project Structure

- `app.py` - root FastAPI entrypoint for the project
- `backend/` - backend services, routes, database models, training, and AI engine
- `frontend/` - React/Vite user interface
- `docs/` - architecture, presentation, and validation documentation
- `walkthrough.md` - run and verification instructions

## Prerequisites

- Python 3.10+ or compatible
- Node.js 18+ and npm
- PostgreSQL running locally

## Setup

### Backend

1. Install backend dependencies:
```bash
cd d:\INTERNSHIP\projectt\backend
pip install -r requirements.txt
```

2. Confirm the PostgreSQL connection in `backend/database.py`.
   - Default URL: `postgresql://postgres:Tejdeep%401234@localhost/cyber_db`
   - Update the URL there if your database credentials or database name differ.

### Frontend

1. Install frontend dependencies:
```bash
cd d:\INTERNSHIP\projectt\frontend
npm install
```

## Run the Project

### 1) Start the backend server

Open a terminal in `d:\INTERNSHIP\projectt\backend` and run:
```bash
python -m uvicorn backend.main:app --reload
```

### 2) Start the frontend server

Open another terminal in `d:\INTERNSHIP\projectt\frontend` and run:
```bash
npm run dev
```

## Access the App

- Frontend: open the Vite URL shown in terminal (usually `http://localhost:5173`)
- Backend API root: `http://localhost:8000`

## Notes

- The frontend and backend are separate services.
- If the backend cannot connect to PostgreSQL, update `backend/database.py`.
- If you want to build the frontend for production, run:
```bash
cd d:\INTERNSHIP\projectt\frontend
npm run build
```
=======
# AI-Based-Cyber-Risk-Scoring

