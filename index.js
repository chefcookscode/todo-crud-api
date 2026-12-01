const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
const db = require("./database");

const app = express();

app.use(express.json());

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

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
    // res.json(tasks);

    const rows = db.prepare("SELECT * FROM tasks").all();

    const result = rows.map(task => ({
        ...task,
        done: Boolean(task.done)
    }));

    res.json(result);
});

// Get a single task
app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = db.prepare(
        "SELECT * FROM tasks WHERE id = ?"
    ).get(id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    res.json({
        ...task,
        done: Boolean(task.done)
    });
});

// Create a new task

app.post("/tasks", (req, res) => {
    const title = req.body?.title;

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
            error: "Title is required"
        });
    }

    const result = db.prepare(
        "INSERT INTO tasks (title, done) VALUES (?, ?)"
    ).run(title.trim(), 0);

    const newTask = {
        id: result.lastInsertRowid,
        title: title.trim(),
        done: false
    };

    res.status(201).json(newTask);
});


// create PUT endpoint
app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    const { title, done } = req.body || {};

    if (
        (title === undefined && done === undefined) ||
        (title !== undefined &&
            (typeof title !== "string" || title.trim() === "")) ||
        (done !== undefined && typeof done !== "boolean")
    ) {
        return res.status(400).json({
            error: "Invalid request body"
        });
    }

    if (title !== undefined) {
        task.title = title.trim();
    }

    if (done !== undefined) {
        task.done = done;
    }

    res.status(200).json(task);
});

//delete endpoint
app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    tasks.splice(index, 1);

    res.status(204).send();
});


app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Invalid JSON"
        });
    }

    next(err);
});



// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
