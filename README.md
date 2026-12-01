
# Task API - CRUD REST API

A simple REST API for managing a to-do list using
Node.js and Express.js.

This project was built as part of the FlyRank
Internship Backend Development Track - Week 2.

## Features

- Create new tasks
- Read all tasks
- Read a single task
- Update existing tasks
- Delete tasks
- Input validation
- HTTP status codes and error handling
- Interactive Swagger UI documentation

## Tech Stack

- JavaScript
- Node.js
- Express.js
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

## Example Request

Create a task:

```json
{
    "title": "Buy milk"
}
```

Example response:

```json
{
    "id": 4,
    "title": "Buy milk",
    "done": false
}
```

## curl Test Output
```
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 15
ETag: W/"f-VaSQ4oDUiZblZNAEkkN+sX+q3Sg"
Date: Sat, 28 Nov 2026 08:00:47 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"status":"ok"}
```

## Swagger UI

Open http://localhost:3000/docs to test the API
using Swagger UI.

![Swagger UI](screenshots/swagger-ui.png)

## Data Storage

The API uses an in-memory array to store tasks.
No database is used. All changes are lost when
the server restarts.

## What I Learned

- How REST APIs work
- How to implement CRUD operations
- How to validate incoming requests
- How to use HTTP status codes
- How to document APIs using Swagger UI
- How to manage a project using Git and GitHub

## Author

Priyanshu Kumar Pandey



## SQL Experiment

I used DB Browser for SQLite to execute SQL queries
directly on the database.

Example query:

```sql
SELECT * FROM tasks WHERE done = 1;
```

This query returned all completed tasks.

I also updated tasks directly using SQL and verified
that the changes appeared in the API without
restarting the server.

## Database Screenshot

![SQLite Database](screenshots/database.png)

