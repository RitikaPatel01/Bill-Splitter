
export function calculateBalances(expenses, members) {
  const balances = {};

  // Start everyone's balance at zero
  for (const member of members) {
    balances[member] = 0;
  }

  // Process every expense
  for (const expense of expenses) {
    balances[expense.paidBy] += expense.amount;

    if (expense.splitType === "custom") {
      // Use the individual custom shares
      for (const member of members) {
        const share = expense.shares[member] || 0;
        balances[member] -= share;
      }
    } else {
      // Divide equally
      const share = expense.amount / members.length;

      for (const member of members) {
        balances[member] -= share;
      }
    }
  }

  return balances;
}
