import express from "express";
import { z } from "zod";
import { PrismaClient, TaskStatus } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });
const app = express();

app.use(express.json());

const createTaskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  status: z.enum([TaskStatus.pending, TaskStatus.completed]).optional(),
});

const updateStatusSchema = z.object({
  status: z.enum([TaskStatus.pending, TaskStatus.completed]),
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/tasks", async (req, res) => {
  const parsed = createTaskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid task payload" });
  }

  const task = await prisma.task.create({ data: parsed.data });
  return res.status(201).json(task);
});

app.get("/tasks", async (_req, res) => {
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" } });
  return res.json(tasks);
});

app.patch("/tasks/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid task id" });
  }

  const parsed = updateStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid status payload" });
  }

  try {
    const task = await prisma.task.update({
      where: { id },
      data: { status: parsed.data.status },
    });
    return res.json(task);
  } catch {
    return res.status(404).json({ error: "Task not found" });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid task id" });
  }

  try {
    await prisma.task.delete({ where: { id } });
    return res.status(204).send();
  } catch {
    return res.status(404).json({ error: "Task not found" });
  }
});

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`Task API running on http://localhost:${port}`);
});
