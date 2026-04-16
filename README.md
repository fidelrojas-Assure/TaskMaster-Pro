# TaskMaster Pro API

A minimal task management API built with Express, Prisma ORM, and SQLite.

## Stack

- Node.js + TypeScript
- Express
- Prisma ORM (SQLite)
- Zod (request validation)

## Data Model

`Task` fields:

- `id` (auto-increment integer primary key)
- `title` (required string)
- `description` (optional string)
- `status` (`pending` or `completed`, defaults to `pending`)
- `createdAt` (date/time, defaults to current timestamp)

Schema location: `prisma/schema.prisma`

## Setup

1. Install dependencies:

```bash
npm install
```

2. Ensure environment variable exists in `.env`:

```env
DATABASE_URL="file:./dev.db"
```

3. Generate Prisma client:

```bash
npx prisma generate
```

4. Apply migrations / create SQLite database:

```bash
npx prisma migrate dev --name init
```

## Run the App

Development mode:

```bash
npm run dev
```

Build and run production mode:

```bash
npm run build
npm run start
```

Type-check only:

```bash
npm run typecheck
```

Default server URL: `http://localhost:3000`

## API Endpoints

- `GET /health` - health check
- `POST /tasks` - create task
- `GET /tasks` - list tasks
- `PATCH /tasks/:id/status` - update task status
- `DELETE /tasks/:id` - delete task

### Example Requests (Git Bash / macOS / Linux)

Create task:

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write README","description":"Document project setup"}'
```

List tasks:

```bash
curl http://localhost:3000/tasks
```

Update status:

```bash
curl -X PATCH http://localhost:3000/tasks/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'
```

Delete task:

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

### PowerShell equivalents

```powershell
curl -X POST http://localhost:3000/tasks `
  -H "Content-Type: application/json" `
  -d "{\"title\":\"Write README\",\"description\":\"Document project setup\"}"
```

## Prompts And Accepted Suggestions

The following user prompts and accepted assistant suggestions drove this implementation:

1. "Generate rules for this project: use Clean Architecture, strong typing, and professional documentation standards."
2. "Create a data model in SQLite using an ORM (Prisma or SQLAlchemy) for a task app with fields: id, title, description, status (pending/completed), and creation date."
3. Accepted suggestion: scaffold a small Node/Express CRUD API for the `Task` model.
4. Accepted suggestion: add a `README.md` with setup, run steps, and `curl` examples for each endpoint.
5. "README.md explaining how to run the app and prompts used."
