import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { createTask } from "@/api/tasks"
import type { Task } from "@/types/task"
import type { AddBarProps } from "@/components/sections/AddBarDesktop"
import { DEFAULT_PROJECT, getProjects, matchProject } from "@/utils/tasks"
import { useToast } from "@/context/ToastContext"
import { useFilters } from "./useFilters"
import useProjectDraft from "./useProjectDraft"

type AddTaskForm = Omit<AddBarProps, "projects">

const focusTitleInput = (form: HTMLFormElement) => {
  const input = form.elements.namedItem("title")
  if (input instanceof HTMLInputElement) input.focus()
}

const useAddTask = (tasks: Task[], onAdd: (task: Task) => void): AddTaskForm => {
  const { project: filter } = useFilters()
  const defaultProject = filter ?? DEFAULT_PROJECT
  const showToast = useToast()

  const [title, setTitle] = useState("")
  const [newTaskDue, setNewTaskDue] = useState<string | null>(null)
  const [lastFilter, setLastFilter] = useState(filter)
  const [isAdding, setIsAdding] = useState(false)

  const {
    project: newTaskProject,
    setProject: setNewTaskProject,
    isNew: isNewProject,
    startNew: startNewProject,
    cancelNew: cancelNewProject,
    reset: resetNewTaskProject,
  } = useProjectDraft(defaultProject)

  if (filter !== lastFilter) {
    setLastFilter(filter)
    resetNewTaskProject(defaultProject)
  }

  const trimmedTitle = title.trim()
  const taskProject = matchProject(getProjects(tasks), newTaskProject)
  const isAddDisabled = !trimmedTitle || !taskProject

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget

    if (isAdding || isAddDisabled) return

    setIsAdding(true)

    try {
      onAdd(await createTask({ title: trimmedTitle, project: taskProject, due: newTaskDue ?? undefined }))
      setTitle("")
      setNewTaskDue(null)
      resetNewTaskProject(taskProject)
    } catch {
      showToast({ id: "add-failed", message: "Couldn't add the task.", variant: "danger" })
    } finally {
      setIsAdding(false)
      focusTitleInput(form)
    }
  }

  const onTitleChange = (event: ChangeEvent<HTMLInputElement>) => setTitle(event.target.value)

  return {
    title,
    onTitleChange,
    onSubmit,
    newTaskProject,
    isNewProject,
    setNewTaskProject,
    startNewProject,
    cancelNewProject,
    newTaskDue,
    setNewTaskDue,
    isAdding,
    isAddDisabled,
  }
}

export default useAddTask
