export function calculateBalances(expenses, members) {
  const balances = {};

  for (const member of members) {
    balances[member] = 0;
  }

  for (const expense of expenses) {
    const share = expense.amount / members.length;

  balances[expense.paidBy] += expense.amount;
  for (const member of members) {
      balances[member] -= share;
    }
}

  return balances;
}