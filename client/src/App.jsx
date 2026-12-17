function App(){
  const expenses = [{ id:1, description: "Rent", amount: 9000, paidBy: "Aman"},
    { id:2, description: "Wifi", amount: 800,paidBy: "Riya"}
  ];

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