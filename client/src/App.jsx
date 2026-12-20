import {useState} from "react";
import { calculateBalances,settle} from "./utils/balance";
const [groups, setGroups] = useState([
  {
    id: 1,
    name: "Flat",
    members: ["Aman", "Riya", "Karan"],
    expenses: [
      { id: 1, description: "Rent", amount: 9000, paidBy: "Aman" },
      { id: 2, description: "Wifi", amount: 800, paidBy: "Riya" },
    ],
  },
  {
    id: 2,
    name: "Goa Trip",
    members: ["Aman", "Riya", "Sam", "Neha"],
    expenses: [],
  },
]);
const [selectedId, setSelectedId] = useState(1);

const group = groups.find((g) => g.id === selectedId);
const members = group.members;
const expenses = group.expenses;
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
    setGroups(
    groups.map((g) =>
     g.id === selectedId
      ? { ...g, expenses: [...g.expenses, newExpense] }
      : g
  )
);
    setDescription("");
    setAmount("");
    setPaidBy("");

  }

  function handleDelete(id) {
    setGroups(
    groups.map((g) =>
     g.id === selectedId
      ? { ...g, expenses: g.expenses.filter((x) => x.id !== id) }
      : g
  )
);}
  
  const total = expenses.reduce((sum,e) => sum + e.amount,0);
  const balances = calculateBalances(expenses, members);
  const payments = settle(balances);
  return(
    <div>
      <h1>Expense Splitter</h1>
      <select
        value={selectedId}
        onChange={(e) => {
          setSelectedId(Number(e.target.value));
          setPaidBy("");
        }}
      >
        {groups.map((g) => (
          <option key={g.id} value={g.id}>{g.name}</option>
        ))}
    </select>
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
      <h3>Settle up</h3>
      <ul>
        {payments.map((p, index) => (
          <li key={index}>
            {p.from} pays {p.to} ₹{p.amount.toFixed(2)}
          </li>
        ))}
      </ul>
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