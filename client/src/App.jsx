import {useState} from "react";
function App(){
  const [expenses, setExpenses] = useState([
    {id: 1, description: "Dinner", amount: 50, paidBy: "Alice"},
    {id: 2, description: "Movie Tickets", amount: 30, paidBy: "Bob"},
  ]);
  return(
    <div>
      <h1>Expense Splitter</h1>
      <ul>
        {expenses.map((e) => (
          <li key={e.id}>
            {e.description}:  ${e.amount} paid by {e.paidBy}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;