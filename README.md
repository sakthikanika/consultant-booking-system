
# Consultant Booking System — Track E (Booking Flow MVP)

## Track chosen and why
I selected Track E – Booking time for consultant because it demonstrates real, production-style thinking: managing availability, booking flows, API integration, and database persistence while staying within a realistic MVP scope.

This track allowed me to show both backend fundamentals and a polished, user-friendly UI.

---

## Features implemented

### Frontend
- Create booking slots
- List all available slots
- Book a slot (prevents double-booking)
- Animated UI using Framer Motion
- Confirmation modal with close button
- Basic validation and empty-state handling

### Backend
- REST API built with Express
- SQLite database for persistence
- Input validation and clear error messages
- Clean and organized folder structure

### Production basics
- Environment variables using .env.example
- No secrets committed to the repository
- Clear run instructions in README
- AI collaboration log included

---

## Tech Stack

### Frontend
- React (Vite)
- Framer Motion
- Axios

### Backend
- Node.js and Express
- SQLite (sqlite3)
- CORS
- Dotenv

---

## How to run locally

### Backend
1. Open terminal  
2. Navigate to backend folder  
3. Run:

```

cd backend
npm install
node server.js

```

Backend will run at:

http://localhost:4000

---

### Frontend
1. Open another terminal  
2. Navigate to frontend folder  
3. Run:

```

cd frontend
npm install
npm run dev

```

Frontend will run at:

http://localhost:5173

---

## API Endpoints

### Slots
- POST /slots      Create slot
- GET /slots       List slots

### Bookings
- POST /bookings   Book a slot

---

## Data Model

### Slots table
- id (primary key)
- date
- start_time
- end_time
- status (available or booked)

### Bookings table
- id (primary key)
- slot_id (foreign key to slots)
- name
- email

---

## AI Collaboration Log

Tools used: ChatGPT

How AI helped:
- Suggested backend and frontend structure
- Helped debug React, Axios and Vite issues
- Provided guidance on adding animations
- Helped write clear explanations for README
- Suggested production-minded practices

Example prompt used:
"Help me build Track E booking system using Node and React with database persistence and clean UI."

Example where I corrected AI output:
AI initially referenced a file that did not exist (server.js path).  
I created the missing file manually and adjusted code to match my own structure, confirming functionality instead of copying blindly.

---

## Trade-offs and next improvements

- Replace prompt-based booking with popup form
- Add authentication for admin slot creation
- Add email notifications for bookings
- Improve calendar and time picker design
- Add responsive mobile UI layout
- Optionally add booking analytics dashboard

---

## Sample Data

Example slot:
2026-01-03, 13:30 to 14:30, status: available

Example booking:
Name: John  
Email: john@example.com
