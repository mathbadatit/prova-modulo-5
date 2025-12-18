const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3000;

app.get('/unique', (req, res) => {
    const input = req.body.ids;
    if (!input || !Array.isArray(input)) return res.send("Input non valido");
    
    const result = [...new Set(input)];
    res.json({ unique: result });
});

app.get('/total-price', (req, res) => {
    const items = req.body.items;
    if (!items || !Array.isArray(items)) return res.send("Input non valido");
    
    const finalTotal = items.reduce((total, prodotto) => total + (prodotto.price * prodotto.qty), 0);
    res.json({ total: finalTotal });
});

app.get('/usernames', (req, res) => {
    const users = req.body.users;
    if (!users || !Array.isArray(users)) return res.send("Input non valido");

    const names = users.map((userObj) => userObj.username); 
    
    res.json({ usernames: names });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
