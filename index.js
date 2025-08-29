const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

let tasks = [];
let currentId = 1;

app.get('/tasks', (req, res) => {
    res.json(tasks);
});

app.post('/tasks', (req, res) => {
    const task = { id: currentId++, name: req.body.name };
    tasks.push(task);
    res.status(201).json(task);
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});