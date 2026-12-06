const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const users = []; 
const messages = []; 

app.post('/signup', (req, res) => {
    const { username, password } = req.body;
    if (users.find(u => u.username === username)) return res.send("Username taken");
    users.push({ username, password });
    res.send("Success");
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) res.send("Success");
    else res.send("Wrong username or password");
});

app.post('/send', (req, res) => {
    const { from, to, text } = req.body;
    messages.push({ from, to, text, time: Date.now() });
    res.send("Sent");
});

app.get('/messages/:user1/:user2', (req, res) => {
    const { user1, user2 } = req.params;
    const chat = messages.filter(m => 
        (m.from === user1 && m.to === user2) || 
        (m.from === user2 && m.to === user1)
    );
    res.json(chat);
});

const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => console.log('Blitz Backend running on port ' + port));
