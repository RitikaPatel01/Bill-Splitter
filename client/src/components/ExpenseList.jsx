
function ExpenseList({ expenses, onDelete }) {
  return (
    <div className="expense-list">
      {expenses.length === 0 ? (
        <p className="empty-message">
          No expenses added yet.
        </p>
      ) : (
        <div className="expense-items">
          {expenses.map((e) => (
            <div className="expense-row" key={e.id}>
              <div className="expense-info">
                <h4>{e.description}</h4>
                <p>Paid by {e.paidBy}</p>
              </div>

              <div className="expense-actions">
                <strong>
                  ₹{Number(e.amount).toFixed(2)}
                </strong>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => onDelete(e.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;
