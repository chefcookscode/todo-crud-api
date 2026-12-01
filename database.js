
const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "tasks.db"));

const initialize = db.transaction(() => {

    const tableExists = db.prepare(
        "SELECT name FROM sqlite_master WHERE type = ? AND name = ?"
    ).get("table", "tasks");

    db.exec(`
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            done INTEGER NOT NULL DEFAULT 0
        )
    `);

    if (!tableExists) {
        const insert = db.prepare(
            "INSERT INTO tasks (title, done) VALUES (?, ?)"
        );

        insert.run("Learn JavaScript", 1);
        insert.run("Learn Express", 0);
        insert.run("Build CRUD API", 0);
    }
});

initialize();

module.exports = db;
