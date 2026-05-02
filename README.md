# MentorPath - Online Mentorship & Coaching Platform

## Tech Stack
- **Frontend:** React 18 + React Router v6
- **Styling:** Custom CSS (DM Serif Display + DM Sans fonts)
- **Backend (next step):** Node.js + Express + MySQL

---

## Project Structure
```
mentorpath/
├── public/
│   └── index.html
├── src/
│   ├── context/
│   │   └── AuthContext.js       # Login/logout state
│   ├── pages/
│   │   ├── LandingPage.js       # Home page (heroes, mentors, pricing, alumni)
│   │   ├── LandingPage.css
│   │   ├── LoginPage.js         # Login with demo credentials
│   │   ├── SignupPage.js        # Registration
│   │   ├── AuthPages.css
│   │   ├── AdminDashboard.js    # Admin panel
│   │   ├── MentorDashboard.js   # Mentor panel
│   │   └── MenteeDashboard.js   # Student panel
│   ├── App.js                   # Routing
│   ├── App.css                  # Global styles
│   └── index.js                 # Entry point
└── package.json
```

---

## How to Run

### Step 1: Install Node.js
Download from https://nodejs.org (LTS version)

### Step 2: Open VS Code terminal and run:
```bash
cd mentorpath
npm install
npm start
```

The app will open at: **http://localhost:3000**

---

## Demo Login Credentials (for review)
| Role   | Email                    | Password   |
|--------|--------------------------|------------|
| Admin  | admin@mentorpath.in      | admin123   |
| Mentor | mentor@mentorpath.in     | mentor123  |
| Mentee | mentee@mentorpath.in     | mentee123  |

> On the Login page, click the **Admin / Mentor / Mentee** buttons to auto-fill credentials.

---

## Pages & Features

### Landing Page (/)
- Hero section with stats
- How it works (3 steps)
- Featured mentors
- **Fee Structure / Pricing** (Starter ₹2,499 | Pro ₹4,999 | Premium ₹8,999)
- **Alumni Testimonials / Feedback**
- FAQ section

### Admin Dashboard (/admin)
- Overview stats
- Manage mentees & mentors
- **Mentor Matching** (assign mentors to students)
- Session management
- Progress tracking

### Mentor Dashboard (/mentor)
- My mentees list
- Session management
- Set availability
- Progress notes

### Mentee Dashboard (/mentee)
- Personal progress tracker
- Goal setting & completion
- Session booking
- Find mentors
- View my mentor

---

## Next Steps (Backend - MySQL)

### Tables to create:
```sql
CREATE TABLE users (id, name, email, password, role, phone);
CREATE TABLE mentors (id, user_id, domain, experience, bio, rating);
CREATE TABLE mentees (id, user_id, goal, mentor_id);
CREATE TABLE sessions (id, mentor_id, mentee_id, topic, date, time, status);
CREATE TABLE progress (id, mentee_id, goal, completion, notes, updated_at);
CREATE TABLE fees (id, plan_name, price, features);
```

### API endpoints (Node.js + Express):
- POST /api/auth/login
- POST /api/auth/register
- GET /api/mentors
- POST /api/sessions/book
- GET /api/progress/:menteeId
- PUT /api/matching/assign
