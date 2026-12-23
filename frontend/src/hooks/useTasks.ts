import { useEffect, useMemo, useRef, useState } from "react"
import axios from "axios"
import { getTasks, updateTask, deleteTask } from "@/api/tasks"
import { isNotFound } from "@/api/axiosError"
import type { Task } from "@/types/task"
import { removeById, replaceById } from "@/utils/tasks"
import { useToast } from "@/context/ToastContext"

const useTasks = () => {
  const showToast = useToast()

  const [tasks, setTasks] = useState<Task[]>([])
  const [deletedIds, setDeletedIds] = useState<number[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const latestUpdate = useRef(new Map<number, object>())

  const activeTasks = useMemo(() => tasks.filter((task) => !deletedIds.includes(task.id)), [tasks, deletedIds])

  const showError = (id: string, message: string) => showToast({ id, message, variant: "danger" })

  const loadTasks = (signal?: AbortSignal) => {
    getTasks(signal)
      .then((data) => {
        setTasks(data)
        setError(null)
      })
      .catch((error) => {
        if (axios.isCancel(error)) return
        setError(error.message)
      })
      .finally(() => {
        if (!signal?.aborted) setIsLoading(false)
      })
  }

  useEffect(() => {
    const controller = new AbortController()
    loadTasks(controller.signal)
    return () => controller.abort()
  }, [])

  const retry = () => {
    if (isLoading) return
    setIsLoading(true)
    loadTasks()
  }

  const replaceTask = (id: number, changes: Partial<Task>) => setTasks((current) => replaceById(current, id, changes))

  const removeTask = (id: number) => setTasks((current) => removeById(current, id))

  const addTask = (task: Task) => setTasks((current) => [task, ...current])

  const findTask = (id: number) => {
    return tasks.find((currentTask) => currentTask.id === id)
  }

  const changeTask = async (id: number, changes: Partial<Task>) => {
    const task = findTask(id)

    if (!task) return

    const request = {}
    latestUpdate.current.set(id, request)
    const isLatest = () => latestUpdate.current.get(id) === request

    replaceTask(id, changes)

    try {
      const savedTask = await updateTask(id, changes)
      if (isLatest()) replaceTask(id, savedTask)
    } catch (error) {
      if (!isLatest()) return

      if (isNotFound(error)) {
        removeTask(id)
        showError("task-gone", "That task was deleted elsewhere.")
        return
      }

      replaceTask(id, task)
      showError("update-failed", "Couldn't save the change.")
    }
  }

  const toggleTask = (id: number) => {
    const task = findTask(id)
    if (task) changeTask(id, { done: !task.done })
  }

  const restoreTask = (id: number) => {
    setDeletedIds((current) => current.filter((deletedId) => deletedId !== id))
  }

  const confirmDelete = async (id: number) => {
    try {
      await deleteTask(id)
      removeTask(id)
    } catch {
      showError("delete-failed", "Couldn't delete the task.")
    }
    restoreTask(id)
  }

  const onDelete = (id: number) => {
    setDeletedIds((current) => [...current, id])
    showToast({
      id: `delete-${id}`,
      message: "Task deleted",
      onUndo: () => restoreTask(id),
      onExpire: () => confirmDelete(id),
    })
  }

  return {
    tasks: activeTasks,
    error,
    isLoading,
    retry,
    addTask,
    toggleTask,
    changeTask,
    onDelete,
  }
}

export default useTasks
