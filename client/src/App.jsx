import {useState} from "react";
function App(){
  const [expenses, setExpenses] = useState([
    {id: 1, description: "Dinner", amount: 50, paidBy: "Alice"},
    {id: 2, description: "Movie Tickets", amount: 30, paidBy: "Bob"},
  ]);

  const [description,setDescription] = useState("");
  const [amount,setAmount] = useState("");
  const [paidBy,setPaidBy] = useState("");

  function handleSubmit(e){
    e.preventDefault();

    const newExpense = {
      id : Date.now(),
      description,
      amount: Number(amount),
      paidBy,

    };
    setExpenses([...expenses, newExpense]);
    setDescription("");
    setAmount("");
    setPaidBy("");

  }

  return(
    <div>
      <h1>Expense Splitter</h1>
      <form onsubmit={handleSubmit}>
        <input
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          required placeholder="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          placeholder="Paid by"
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>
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