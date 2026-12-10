import { api } from "./client"
import type { Task } from "@/types/task"

export type TaskCreate = {
  title: string
  project?: string
  due?: string | null
}

export type TaskUpdate = Partial<Omit<Task, "id">>

export const getTasks = async (signal?: AbortSignal) => {
  const { data } = await api.get<Task[]>("/tasks", { signal })
  return data
}

export const createTask = async (task: TaskCreate) => {
  const { data } = await api.post<Task>("/tasks", task)
  return data
}

export const updateTask = async (id: number, changes: TaskUpdate) => {
  const { data } = await api.patch<Task>(`/tasks/${id}`, changes)
  return data
}

export const deleteTask = async (id: number) => {
  await api.delete(`/tasks/${id}`)
}
