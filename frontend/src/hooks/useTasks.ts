import { useEffect, useState, type SubmitEvent, type ChangeEvent } from "react"
import axios from "axios"
import { getTasks, updateTask, deleteTask, createTask } from "@/api/tasks"
import type { Task } from "@/types/task"

const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const controller = new AbortController()

    getTasks(controller.signal)
      .then((data) => setTasks(data))
      .catch((error) => {
        if (axios.isCancel(error)) return
        setError(error.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [])

  const replaceTask = (id: number, changes: Partial<Task>) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...changes } : task)))
  }

  const findTask = (id: number) => {
    return tasks.find((currentTask) => currentTask.id === id)
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedTitle = title.trim()

    if (!trimmedTitle) return

    const newTask = await createTask({ title: trimmedTitle })
    setTasks((current) => [newTask, ...current])
    setTitle("")
  }

  const handleTask = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value)

  const changeTask = async (id: number, changes: Partial<Task>) => {
    const task = findTask(id)

    if (!task) return

    replaceTask(id, changes)

    try {
      replaceTask(id, await updateTask(id, changes))
    } catch {
      replaceTask(id, task)
    }
  }

  const toggleTask = (id: number) => {
    const task = findTask(id)
    if (task) changeTask(id, { done: !task.done })
  }

  const onRename = (id: number, title: string) => changeTask(id, { title })

  const onDelete = async (id: number) => {
    const previous = tasks

    setTasks((current) => current.filter((task) => task.id !== id))

    try {
      await deleteTask(id)
    } catch {
      setTasks(previous)
    }
  }

  return { tasks, error, isLoading, title, handleTask, handleSubmit, toggleTask, onRename, onDelete }
}

export default useTasks
