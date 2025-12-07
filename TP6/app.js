const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Fake database
let tasks = [];

// ROUTE: Home
app.get('/', (req, res) => {
    const user = "Nour Nsiri";
    res.render('index', { user });
});

// ROUTE: Profile
app.get('/profile', (req, res) => {
    const user = {
        name: 'John Doe',
        age: 28,
        occupation: 'Software Engineer',
        hobbies: ['Coding', 'Gaming', 'Hiking']
    };
    res.render('profile', { user });
});

// ROUTE: About
app.get('/about', (req, res) => {
    res.render('about');
});

// ROUTE: Contact
app.get('/contact', (req, res) => {
    const email = "nour.nsiri@example.com";
    res.render('contact', { email });
});

// ROUTE: Tasks page
app.get('/tasks', (req, res) => {
    res.render('tasks', { tasks, total: tasks.length });
});

// API: Add task (with validation)
app.post('/tasks', (req, res) => {
    const title = req.body.title;

    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Task title is required" });
    }

    tasks.push({ title });
    res.json({ message: "Task added", tasks });
});

// Start server
const PORT = 3000;
app.listen(PORT, () =>
    console.log(`Serveur sur http://localhost:${PORT}`)
);
