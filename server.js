const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 5001; // different port (important)

app.use(cors());
app.use(bodyParser.json());

let users = [];

// Home route
app.get('/', (req, res) => {
    res.send("New Server Running 🚀");
});

// Register route
app.post('/register', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).send("All fields required");
    }

    users.push({ name, email });

    res.send("User Registered!");
});

// Get users
app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});