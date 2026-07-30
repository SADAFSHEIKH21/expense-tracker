# Personal Expense Tracker (MERN)

A simple full-stack expense tracker. Add, view, and delete expenses, with a running total.

## Tech Stack
- MongoDB (Atlas)
- Express.js
- React (Vite)
- Node.js

## Project Structure
```
expense-tracker/
  backend/     -> Express API + MongoDB
  frontend/    -> React app
```

---

## 1. Backend Setup (do this first)

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set:
```
PORT=5000
MONGO_URI=<your MongoDB Atlas connection string>
```

### Getting a MongoDB Atlas connection string (free)
1. Go to https://www.mongodb.com/cloud/atlas/register and sign up (free).
2. Create a free "M0" cluster.
3. Under Database Access, create a database user (username + password).
4. Under Network Access, add IP `0.0.0.0/0` (allow access from anywhere — fine for this assignment).
5. Click "Connect" on your cluster -> "Drivers" -> copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/expensetracker?retryWrites=true&w=majority`
6. Replace `<username>` and `<password>` with your actual values, paste it into `MONGO_URI` in `.env`.

Run the backend:
```bash
npm run dev
```
You should see `MongoDB connected` and `Server running on port 5000` in the terminal.

Test it quickly in the browser: open `http://localhost:5000` — you should see "Expense Tracker API is running".

---

## 2. Frontend Setup

Open a **new terminal window** (keep backend running):
```bash
cd frontend
npm install
npm run dev
```
This will open the app at `http://localhost:5173`. The frontend is already configured to call your local backend at `http://localhost:5000/api/expenses`.

Try adding an expense — if it shows up in the list, your full stack is working end to end.

---

## 3. Push to GitHub

From the `expense-tracker` root folder:
```bash
git init
git add .
git commit -m "Initial commit: MERN expense tracker"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```
(Create the empty repo first on github.com — don't initialize it with a README there, to avoid merge conflicts.)

---

## 4. Deployment

### Backend -> Render
1. Go to https://render.com, sign up/log in with GitHub.
2. New -> Web Service -> connect your GitHub repo.
3. Set **Root Directory** to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variable `MONGO_URI` (same value as your local `.env`).
7. Deploy. Once live, note the URL, e.g. `https://your-app.onrender.com`.

### Frontend -> Vercel (or Netlify)
1. Go to https://vercel.com, sign up/log in with GitHub, import your repo.
2. Set **Root Directory** to `frontend`.
3. Add environment variable: `VITE_API_URL` = `https://your-app.onrender.com/api/expenses`
4. Deploy.

Once both are live, open your Vercel URL and confirm you can add/view/delete expenses — this confirms the deployed frontend is correctly talking to the deployed backend.

---

## API Endpoints
| Method | Route              | Description        |
|--------|---------------------|---------------------|
| POST   | /api/expenses        | Add new expense     |
| GET    | /api/expenses        | Get all expenses    |
| DELETE | /api/expenses/:id    | Delete an expense   |
