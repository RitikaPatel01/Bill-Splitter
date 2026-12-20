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
export function settle(balances) {
  const creditors = [];
  const debtors = [];

  for (const [name, amt] of Object.entries(balances)) {
    const paise = Math.round(amt * 100);
    if (paise > 0) creditors.push({ name, paise });
    else if (paise < 0) debtors.push({ name, paise: -paise });
  }

  const payments = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].paise, creditors[j].paise);
    payments.push({
      from: debtors[i].name,
      to: creditors[j].name,
      amount: pay / 100,
    });
    debtors[i].paise -= pay;
    creditors[j].paise -= pay;
    if (debtors[i].paise === 0) i++;
    if (creditors[j].paise === 0) j++;
  }
  return payments;
}