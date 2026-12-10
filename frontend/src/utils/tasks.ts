import type { Task } from "@/types/task"

export const filterByProject = (tasks: Task[], project?: string) =>
  project ? tasks.filter((task) => task.project === project) : tasks

export const filterByStatus = (tasks: Task[], status?: string) =>
  status ? tasks.filter((task) => task.done === (status === "done")) : tasks

export const countOpen = (tasks: Task[]) => tasks.filter((task) => !task.done).length

export const getProjects = (tasks: Task[]) =>
  [...new Set(tasks.map((task) => task.project))].map((name) => ({
    name,
    count: tasks.filter((task) => task.project === name).length,
  }))
