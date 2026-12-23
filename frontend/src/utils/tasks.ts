import type { Task } from "@/types/task"

export const DEFAULT_PROJECT = "Learning"

const DEFAULT_PROJECTS = [DEFAULT_PROJECT, "Work", "Home"]

export const filterByProject = (tasks: Task[], project?: string) => (project ? tasks.filter((task) => task.project === project) : tasks)

export const filterByStatus = (tasks: Task[], status?: string) =>
  status ? tasks.filter((task) => task.done === (status === "done")) : tasks

export const countOpen = (tasks: Task[]) => tasks.filter((task) => !task.done).length

export const getProjects = (tasks: Task[]) =>
  [...new Set([...DEFAULT_PROJECTS, ...tasks.map((task) => task.project)])]
    .sort((a, b) => a.localeCompare(b))
    .map((name) => ({
      name,
      count: tasks.filter((task) => task.project === name).length,
    }))

export const matchProject = (projects: { name: string }[], typed: string) => {
  const name = typed.trim()
  const existing = projects.find((project) => project.name.toLowerCase() === name.toLowerCase())

  return existing ? existing.name : name
}

export const replaceById = (tasks: Task[], id: number, changes: Partial<Task>) =>
  tasks.map((task) => (task.id === id ? { ...task, ...changes } : task))

export const removeById = (tasks: Task[], id: number) => tasks.filter((task) => task.id !== id)
