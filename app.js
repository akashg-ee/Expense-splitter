const friends = ["Akash", "Rahul", "Aman"];
const expenses = [
  { paidBy: "Akash", amount: 600 },
  { paidBy: "Rahul", amount: 300 },
];
const balance = {};

for (const name of friends) {
  balance[name] = 0;
}

for (const e of expenses) {
  const share = e.amount / friends.length;
  balance[e.paidBy] += e.amount;
  for (const name of friends) {
    balance[name] -= share;
  }
}

for (const name of friends) {
  console.log(name, balance[name]);
}

const people = friends.map(name => ({ name, amount: balance[name] }));
const creditors = people.filter(p => p.amount > 0.01).sort((a, b) => b.amount - a.amount);
const debtors = people.filter(p => p.amount < -0.01).sort((a, b) => a.amount - b.amount);

let i = 0, j = 0;
while (i < debtors.length && j < creditors.length) {
  const pay = Math.min(-debtors[i].amount, creditors[j].amount);
  console.log(debtors[i].name, "pays", creditors[j].name, pay.toFixed(2));
  debtors[i].amount += pay;
  creditors[j].amount -= pay;
  if (debtors[i].amount > -0.01) i++;
  if (creditors[j].amount < 0.01) j++;
}