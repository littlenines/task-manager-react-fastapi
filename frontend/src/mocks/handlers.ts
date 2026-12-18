import { http, HttpResponse } from "msw"
import type { Task } from "@/types/task"

export const sampleTasks: Task[] = [
  { id: 1, title: "Model a Task with Pydantic", project: "Learning", due: null, done: false },
  { id: 2, title: "Read the FastAPI tutorial", project: "Learning", due: null, done: true },
]

export const handlers = [
  http.get("*/tasks", () => HttpResponse.json(sampleTasks)),

  http.post("*/tasks", async ({ request }) => {
    const body = (await request.json()) as { title: string; project: string; due?: string | null }
    return HttpResponse.json(
      { id: 3, title: body.title, project: body.project, due: body.due ?? null, done: false },
      { status: 201 },
    )
  }),

  http.patch("*/tasks/:id", async ({ params, request }) => {
    const changes = (await request.json()) as Partial<Task>
    const task = sampleTasks.find((task) => task.id === Number(params.id))
    return HttpResponse.json({ ...task, ...changes })
  }),

  http.delete("*/tasks/:id", () => new HttpResponse(null, { status: 204 })),
]
