const express = require('express');
const app = express();
const port = 3000;

// Mock user data
const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        age: 30
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        age: 25
    },
    {
        id: 3,
        name: "Bob Johnson",
        email: "bob@example.com",
        age: 35
    }
];

// GET endpoint for users
app.get('/api/users', (req, res) => {
    res.json(users);
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
