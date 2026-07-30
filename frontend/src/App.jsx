import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

// While developing locally this points at your local backend.
// After you deploy the backend (e.g. on Render), replace this with
// your deployed backend URL, or better, set VITE_API_URL as an
// environment variable in Vercel/Netlify so you don't have to edit code.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Runs once when the component mounts, like an @PostConstruct init call
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(API_URL);
      setExpenses(res.data);
    } catch (err) {
      console.error("Failed to fetch expenses", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (expenseData) => {
    try {
      const res = await axios.post(API_URL, expenseData);
      setExpenses((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Failed to add expense", err);
      alert("Could not add expense. Check the console/backend logs.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setExpenses((prev) => prev.filter((exp) => exp._id !== id));
    } catch (err) {
      console.error("Failed to delete expense", err);
      alert("Could not delete expense.");
    }
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="app-container">
      <h1>Personal Expense Tracker</h1>

      <ExpenseForm onAdd={handleAdd} />

      <div className="total-box">
        Total Spent: <span>₹{total.toFixed(2)}</span>
      </div>

      {loading ? <p>Loading expenses...</p> : <ExpenseList expenses={expenses} onDelete={handleDelete} />}
    </div>
  );
}

export default App;
