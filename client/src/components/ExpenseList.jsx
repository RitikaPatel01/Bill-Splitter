function ExpenseList({ expenses, onDelete }) {
  return (
    <ul>
      {expenses.map((e) => (
        <li key={e.id}>
          {e.description}: ₹{e.amount} paid by {e.paidBy}
          <button onClick={() => onDelete(e.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;