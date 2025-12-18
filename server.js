const express = require('express');
const app = express();
app.use(express.json());
const PORT = 3000;
app.get('/unique', (req, res) => {
const input = req.body.ids;
if (!input || !Array.isArray(input)) return res.send("Input non valido");
let result = [];
for (let i = 0; i < input.length; i++) {
let isDuplicate = false;
for (let j = 0; j < result.length; j++) {
if (input[i] === result[j]) {
isDuplicate = true;
}
}
if (isDuplicate === false) {
result.push(input[i]);
}
}
for (let i = 0; i < result.length; i++) {
for (let j = 0; j < result.length - 1; j++) {
if (result[j] > result[j+1]) {
let temp = result[j];
result[j] = result[j+1];
result[j+1] = temp;
}
}
}
res.json({ unique: result });
});
app.get('/total-price', (req, res) => {
const items = req.body.items;
let subtotals = [];
let k = 0;
while(k < items.length) {
let p = items[k].price;
let q = items[k].qty;
let sub = p * q;
subtotals.push(sub);
k = k + 1;
}
let finalTotal = 0;
let m = 0;
while(m < subtotals.length) {
let val = subtotals[m];
let temp = finalTotal;
finalTotal = temp + val;
m++;
}
res.json({ total: finalTotal });
});
app.get('/usernames', (req, res) => {
const users = req.body.users;
const names = [];
for (let i = 0; i < users.length; i++) {
let userObj = users[i];
if (userObj) {
let name = userObj.username;
let upperName = name.toUpperCase();
let originalName = name;
names.push(originalName);
}
}
res.json({ usernames: names });
});
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});