
# Task API - CRUD REST API with SQLite

A simple REST API for managing a to-do list using
Node.js, Express.js and SQLite.

This project was developed as part of the FlyRank
Internship Backend Development Track.

## Features

- Create, read, update and delete tasks
- Permanent data storage using SQLite
- Automatic database and table creation
- Automatic insertion of example tasks
- Parameterized SQL queries
- Input validation and error handling
- Interactive Swagger UI documentation

## Tech Stack

- JavaScript
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Swagger UI
- Git and GitHub

## Installation

Clone the repository:

```bash
git clone https://github.com/chefcookscode/todo-crud-api.git
```

Navigate to the project folder:

```bash
cd todo-crud-api
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

The server runs at http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API information |
| GET | /health | Check server health |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get a single task |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |
| GET | /docs | Swagger UI |

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 404 | Not Found |

## Why SQLite?

I chose SQLite because:

- It is lightweight and easy to use.
- It does not require a separate database server.
- It stores data in a single file.
- Data survives server restarts.
- It is suitable for small applications.

## Database Storage

The application stores tasks in a SQLite database
called tasks.db.

The database and tasks table are created automatically
when the application starts for the first time.

The database contains three columns:

| Column | Data Type | Purpose |
|--------|-----------|---------|
| id | INTEGER | Unique task ID |
| title | TEXT | Task name |
| done | INTEGER | Completion status |

The database file is ignored by Git because it is
automatically created on each new installation.

## Week 2 vs Week 3

| Week 2 | Week 3 |
|--------|--------|
| In-memory array | SQLite database |
| Temporary storage | Persistent storage |
| JavaScript array operations | SQL queries |
| Data lost after restart | Data survives restart |

The API endpoints and response formats remain unchanged.

## SQL Experiment

I used DB Browser for SQLite to execute SQL queries
directly on the database.

Example query:

```sql
SELECT * FROM tasks WHERE done = 1;
```

This query returns all completed tasks.

I also updated and deleted tasks using SQL and verified
that the changes appeared in the API without restarting
the server.

## Data Persistence Test

I created tasks through the API, stopped the server,
and started it again.

The newly created tasks were still available.
This confirmed that database persistence works.

## curl Test Output

[
    {"id":1,"title":"Learn JavaScript","done":true},
    {"id":2,"title":"Learn Express","done":false},
    {"id":3,"title":"Build CRUD API","done":false}
]

## Swagger UI

Open http://localhost:3000/docs to test the API.

![Swagger UI](screenshots/swagger-ui.png)

## Database Screenshot

![SQLite Database](screenshots/database.png)

## What I Learned

- How REST APIs work
- How to implement CRUD operations
- How to connect Express with SQLite
- How to execute SQL queries
- How to use parameterized queries
- How database persistence works
- How to document APIs using Swagger UI
- How to manage projects using Git and GitHub

## Author

Priyanshu Kumar Pandey
