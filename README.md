# Task API

A small CRUD API for managing a to-do list, built with Node.js and Express.
Data is stored in memory only, so it resets when the server restarts.

## Run it

```bash
npm install && npm start
```

The server runs at http://localhost:3000 and the interactive docs are at http://localhost:3000/docs.

## Endpoints

| Method | Path | Description | Success | Errors |
|--------|------|-------------|---------|--------|
| GET | / | API info | 200 | - |
| GET | /health | Health check | 200 | - |
| GET | /tasks | List all tasks | 200 | - |
| GET | /tasks/:id | Get one task | 200 | 404 |
| POST | /tasks | Create a task | 201 | 400 |
| PUT | /tasks/:id | Update title and/or done | 200 | 400, 404 |
| DELETE | /tasks/:id | Delete a task | 204 | 404 |

## Example

```
$ curl -i http://localhost:3000/tasks/1
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 45
ETag: W/"2d-ZN2ht4P5n4vXUj4HsI1QTp5HANY"
Date: Sun, 06 Dec 2026 21:22:12 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":1,"title":"Learn Express","done":false}% 
```

## Swagger UI

![Swagger UI](docs/swagger.png)