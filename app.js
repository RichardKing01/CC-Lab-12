const express = require('express');
const app = express();
app.use(express.json());  // Middleware to parse incoming JSON requests

let data = [{ id: 1, name: "Item1" }]; // Sample data

// GET endpoint: Fetch the list of items
app.get('/items', (req, res) => {
    res.json(data); // Sends the current data array as a JSON response
});

// POST endpoint: Add a new item to the list
app.post('/items', (req, res) => {
    const newItem = req.body; // The new item comes in the request body
    data.push(newItem); // Adds the new item to the 'data' array
    res.send('Item added'); // Sends a confirmation message
});

// Start the server on port 3000
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});