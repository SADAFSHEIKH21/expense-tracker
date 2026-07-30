import { useState } from "react";

// onAdd is a function passed down from App.jsx (the parent) - this is how
// child components send data back up in React. Similar to how you'd pass
// a callback/DTO back through a service layer, just at the UI level.
function ExpenseForm({ onAdd }) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page from reloading, like a normal HTML form would

    if (!amount || !description || !category || !date) {
      alert("Please fill in all fields");
      return;
    }

    onAdd({
      amount: parseFloat(amount),
      description,
      category,
      date,
    });

    // reset form fields after submit
    setAmount("");
    setDescription("");
    setCategory("");
    setDate("");
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>

      <div className="form-row">
        <label>Amount</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g. 500"
        />
      </div>

      <div className="form-row">
        <label>Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Groceries"
        />
      </div>

      <div className="form-row">
        <label>Category</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g. Food"
        />
      </div>

      <div className="form-row">
        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
