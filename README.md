# Personal Expense Tracker

A full-stack MERN application to add, view, and delete personal expenses, with a running total.

🔗 **Live Demo:** https://expense-tracker-liart-kappa.vercel.app/
🔗 **Backend API:** https://expense-tracker-47yr.onrender.com

## Features
- Add new expenses (amount, description, category, date)
- View all expenses in a clean, sortable list
- Delete individual expenses
- Live running total of all expenses
- Responsive design

## Tech Stack
- **Frontend:** React (Vite), Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## API Endpoints
| Method | Route              | Description        |
|--------|---------------------|---------------------|
| POST   | /api/expenses        | Add new expense     |
| GET    | /api/expenses        | Get all expenses    |
| DELETE | /api/expenses/:id    | Delete an expense   |

## Running Locally

### Backend
\`\`\`bash
cd backend
npm install
cp .env.example .env   # add your own MongoDB URI
npm run dev
\`\`\`

### Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Author
Sadaf Sheikh
