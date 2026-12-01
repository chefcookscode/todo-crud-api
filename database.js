const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "tasks.db"));

//Create table
db.exec(`
    
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        done INTEGER NOT NULL DEFAULT 0
    )

`);

//Count existing tasks
const count = db.prepare(
    "SELECT COUNT(*) AS total FROM tasks"
).get();

//Insert example tasks if the table is empty
if (count.total === 0) {
    const insert = db.prepare(
        "INSERT INTO tasks (title, done) VALUES (?, ?)"
    );

    insert.run("Learn JavaScript", 1);
    insert.run("Learn Express", 0);
    insert.run("Build CRUD API", 0);
}

module.exports = db;