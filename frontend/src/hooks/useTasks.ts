import { useEffect, useMemo, useState, type SubmitEvent, type ChangeEvent } from "react"
import axios from "axios"
import { getTasks, updateTask, deleteTask, createTask } from "@/api/tasks"
import type { Task } from "@/types/task"
import { DEFAULT_PROJECT, getProjects, matchProject } from "@/utils/tasks"
import { useToast } from "@/context/ToastContext"
import { useFilters } from "./useFilters"
import useProjectDraft from "./useProjectDraft"

const useTasks = () => {
  const { project: filter } = useFilters()
  const defaultProject = filter ?? DEFAULT_PROJECT
  const showToast = useToast()

  const [tasks, setTasks] = useState<Task[]>([])
  const [deletedIds, setDeletedIds] = useState<number[]>([])
  const [title, setTitle] = useState("")
  const [newTaskDue, setNewTaskDue] = useState<string | null>(null)
  const [lastFilter, setLastFilter] = useState(filter)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const {
    project: newTaskProject,
    setProject: setNewTaskProject,
    isNew: isNewProject,
    startNew: startNewProject,
    cancelNew: cancelNewProject,
    reset: resetNewTaskProject,
  } = useProjectDraft(defaultProject)

  const activeTasks = useMemo(() => tasks.filter((task) => !deletedIds.includes(task.id)), [tasks, deletedIds])

  if (filter !== lastFilter) {
    setLastFilter(filter)
    resetNewTaskProject(defaultProject)
  }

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

  const replaceTask = (id: number, changes: Partial<Task>) => {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, ...changes } : task)))
  }

  const findTask = (id: number) => {
    return tasks.find((currentTask) => currentTask.id === id)
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const taskProject = matchProject(getProjects(tasks), newTaskProject)

    if (!trimmedTitle || !taskProject) return

    const newTask = await createTask({ title: trimmedTitle, project: taskProject, due: newTaskDue ?? undefined })
    setTasks((current) => [newTask, ...current])
    setTitle("")
    setNewTaskDue(null)
    resetNewTaskProject(taskProject)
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

  const restoreTask = (id: number) => {
    setDeletedIds((current) => current.filter((deletedId) => deletedId !== id))
  }

  const confirmDelete = async (id: number) => {
    try {
      await deleteTask(id)
      setTasks((current) => current.filter((task) => task.id !== id))
    } catch {
      showToast({ id: "delete-failed", message: "Couldn't delete the task.", variant: "danger" })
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
    title,
    retry,
    handleTask,
    handleSubmit,
    newTaskProject,
    setNewTaskProject,
    isNewProject,
    startNewProject,
    cancelNewProject,
    newTaskDue,
    setNewTaskDue,
    toggleTask,
    changeTask,
    onDelete,
  }
}

export default useTasks
