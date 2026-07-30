function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="empty-state">No expenses yet. Add one above.</p>;
  }

  return (
    <table className="expense-table">
      <thead>
        <tr>
          <th>Description</th>
          <th>Category</th>
          <th>Date</th>
          <th>Amount</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {expenses.map((exp) => (
          <tr key={exp._id}>
            <td>{exp.description}</td>
            <td>{exp.category}</td>
            <td>{new Date(exp.date).toLocaleDateString()}</td>
            <td>₹{exp.amount.toFixed(2)}</td>
            <td>
              <button className="delete-btn" onClick={() => onDelete(exp._id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseList;
