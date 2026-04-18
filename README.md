# Book Management App (Django + React)

## Overview
This project is a full‑stack application built with:
- **Backend:** Django REST Framework
- **Frontend:** React
- **Styling:** TailwindCSS (optional)

It allows adding, listing, and managing books with fields: **title, author, description**.

---

## Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
- Run migrations:

python manage.py makemigrations
python manage.py migrate

Start the Django server:
python manage.py runserver

- API will be available at:
http://127.0.0.1:8000/api/books/

Frontend Setup

- Navigate to the frontend folder:

cd frontend

- Install dependencies:

npm install

Start the React app:

npm start

- Frontend will be available at:

http://localhost:3000


## Features
- Add new books with **title, author, description**
- View list of books fetched from backend API
- Success and error alerts when adding books
- Screenshots included:
  - `backend_screenshot.png` → API JSON response
  - `frontend_screenshot.png` → React form and book list

---

## How to Run
1. Start backend server:
   ```bash
   python manage.py runserver


2. Start frontend server:

npm start

3. Open the frontend in browser:

http://localhost:3000

or

http://localhost:3001

