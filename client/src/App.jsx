import {useState} from "react";
import { calculateBalances,settle} from "./utils/balance";
import ExpenseList from "./components/ExpenseList";
import "./App.css";
import MemberList from "./components/MemberList";

function App(){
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
const [groupName, setGroupName] = useState("");
const [memberNames, setMemberNames] = useState("");
const [selectedId, setSelectedId] = useState(1);
const [splitType, setSplitType] = useState("equal");
const [customShares, setCustomShares] = useState({});

const group = groups.find((g) => g.id === selectedId);
const members = group.members;
const expenses = group.expenses;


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

  function handleCreateGroup(e) {
  e.preventDefault();

  const names = memberNames
    .split(",")
    .map((n) => n.trim())
    .filter((n) => n !== "");

  if (names.length < 2) return;

  const newGroup = {
    id: Date.now(),
    name: groupName,
    members: names,
    expenses: [],
  };

  setGroups([...groups, newGroup]);
  setSelectedId(newGroup.id);
  setPaidBy("");
  setGroupName("");
  setMemberNames("");
}
  return (
  <div className="app">
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon">R</div>
        <div>
          <h1>RoomSync</h1>
          <p>Manage shared expenses easily</p>
        </div>
      </div>

      <div className="header-tag">Expense Manager</div>
    </header>

    <main className="dashboard">
      <section className="welcome">
        <div>
          <p className="eyebrow">YOUR DASHBOARD</p>
          <h2>Expense Splitter</h2>
          <p>Keep track of expenses and settle up with your group.</p>
        </div>
      </section>

      <section className="group-card card">
        <label htmlFor="group-select">Select your group</label>
        <select
          id="group-select"
          value={selectedId}
          onChange={(e) => {
            setSelectedId(Number(e.target.value));
            setPaidBy("");
          }}
        >
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </section>
      <MemberList
  members={members}
  groupName={group.name}
/>

      <div className="dashboard-grid">
        <section className="card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GET STARTED</p>
              <h3>Create a group</h3>
            </div>
            <span className="section-icon">＋</span>
          </div>

          <form onSubmit={handleCreateGroup}>
            <input
              required
              placeholder="Group name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
            />

            <input
              required
              placeholder="Members: Amen, Riya, Karan"
              value={memberNames}
              onChange={(e) => setMemberNames(e.target.value)}
            />

            <button type="submit">Create group</button>
          </form>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">RECORD A PAYMENT</p>
              <h3>Add an expense</h3>
            </div>
            <span className="section-icon">₹</span>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              required
              placeholder="Expense description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              placeholder="Amount (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <select
              required
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
            >
              <option value="">Who paid?</option>
              {members.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>

            <label>Split method</label>

            <select
              value={splitType}
              onChange={(e) => setSplitType(e.target.value)}
            >
              <option value="equal">Equal split</option>
              <option value="custom">Custom split</option>
            </select>
            <p>Selected split: {splitType}</p>

              {splitType === "custom" && (
                <div className="custom-split">
                  <h4>Enter each member's share</h4>

                  {members.map((member) => (
                    <div key={member}>
                      <label>{member}'s share (₹)</label>

                      <input
                        type="number"
                        min="0"
                        placeholder="Enter amount"
                        value={customShares[member] ?? ""}
                        onChange={(e) =>
                          setCustomShares({
                            ...customShares,
                            [member]: Number(e.target.value)
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              )}



            <button type="submit">＋ Add expense</button>
          </form>
        </section>
      </div>

      <section className="card">
        <div className="section-heading">
          <div>
            <p className="eyebrow">TRANSACTION RECORDS</p>
            <h3>Expense history</h3>
          </div>
        </div>

        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </section>

      <section className="total-card">
        <div>
          <p>Total group expenses</p>
          <h2>₹{total.toFixed(2)}</h2>
        </div>
        <div className="total-symbol">₹</div>
      </section>

      <div className="dashboard-grid">
        <section className="card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PAYMENT BREAKDOWN</p>
              <h3>Settle up</h3>
            </div>
          </div>

          {payments.length === 0 ? (
            <p className="empty-message">Everyone is settled up!</p>
          ) : (
            <ul className="simple-list">
              {payments.map((p, index) => (
                <li key={index}>
                  <span>{p.from} pays {p.to}</span>
                  <strong>₹{p.amount.toFixed(2)}</strong>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">GROUP SUMMARY</p>
              <h3>Member balances</h3>
            </div>
          </div>

          <ul className="simple-list">
            {Object.entries(balances).map(([name, amt]) => (
              <li key={name}>
                <span>{name}</span>
                <strong className={amt >= 0 ? "positive" : "negative"}>
                  {amt >= 0 ? "Gets back" : "Owes"} ₹
                  {Math.abs(amt).toFixed(2)}
                </strong>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  </div>
);
}
export default App;