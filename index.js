const express = require('express');
const app = express();
const port = 3000;

import { Client, Databases } from "node-appwrite";

const client = new Client()
    .setEndpoint("https://cloud.appwrite.io/v1")
    .setProject("68a581200014eac790b6")
    .setKey("standard_9699627a70fe509e74711854b46b969170abd90fa255ee2091403e4440ab7f36a9bf4294801691a8c046a41033cac4c46ca3b1cce6c009964c5c74b9c958980fa78ba31f8d98956183e16a95169d3d998738fab3d1da1cf2adf09a4ca82a415cf31123aaf2748a468b538ebb6ebc3867ecfb5022b9f621f9b8753d1f3c49af94"); // API key from Appwrite console

const databases = new Databases(client);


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
