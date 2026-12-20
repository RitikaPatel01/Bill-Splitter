import {useState} from "react";
import { calculateBalances } from "./utils/balance";
const members = ["Aman","Riya","Karan"];
function App(){
  const [expenses, setExpenses] = useState([
    {id: 1, description: "Rent", amount: 9000, paidBy: "Aman"},
    {id: 2, description: "WiFi", amount: 800, paidBy: "Riya"},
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

  function handleDelete(id) {
    setExpenses(expenses.filter((e) => e.id !== id));
  }
  
  const total = expenses.reduce((sum,e) => sum + e.amount,0);
  const balances = calculateBalances(expenses, members);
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
        <select 
         required 
         value={paidBy}
         onChange={(e) => setPaidBy(e.target.value)}>
          <option value="">Paid By</option>
          {members.map((m)=>(<option key={m} value={m}>{m}</option>))}
         </select>
        <button type="submit">Add Expense</button>
      </form>
      <ul>
        {expenses.map((e) => (
          <li key={e.id}>
            {e.description}:  ${e.amount} paid by {e.paidBy}
            <button onClick={() => handleDelete(e.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <h3>Total: ${total}</h3>
      <h3>Balances</h3>
      <ul>
        {Object.entries(balances).map(([name, amt]) => (
          <li key={name}>
            {name} {amt >= 0 ? "gets" : "owes"} ₹{Math.abs(amt).toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;