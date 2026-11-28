// const express = require("express");
// const app = express();

// let tasks = [
//     { id: 1, title: "Learn JavaScript", done: true },
//     { id: 2, title: "Learn Express", done: false },
//     { id: 3, title: "Build CRUD API", done: false }
// ];

// app.get("/", (req,res) => {
//     // res.send("Hello, Server!");

//     res.json({
//         name: "Task API",
//         version: "1.0",
//         endpoints: ["/tasks"]
//     });
// });

// app.get("/health", (req, res) => {
//     res.json({
//         status:"ok"
//     });
// });

// app.get("/tasks", (req, res) => {
//     res.json(tasks);
// });

// app.get("/tasks/:id", (req,res) => {
//     const id = Number(req.params.id);

//     const task = tasks.find(t => t.id === id);

//     if(!task) {
//         return res.status(404).json({
//             error: 'Task ${id} not found'
//         });
//     }
//     res.json(task);
// });


// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });


const express = require("express");
const app = express();

let tasks = [
    { id: 1, title: "Learn JavaScript", done: true },
    { id: 2, title: "Learn Express", done: false },
    { id: 3, title: "Build CRUD API", done: false }
];

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

// Health endpoint
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// Get all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Get a single task
app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    res.json(task);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
