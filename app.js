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