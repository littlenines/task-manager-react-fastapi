import { useState, useRef, type SubmitEvent, type ChangeEvent, type KeyboardEvent, type MouseEvent } from "react"
import type { Task } from "@/types/task"

type EditTaskProps = {
  id: number
  title: string
  project: string
  onEdit: (id: number, changes: Partial<Task>) => void
}

const useEditTask = ({ id, title, project, onEdit }: EditTaskProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(title)
  const [draftProject, setDraftProject] = useState(project)
  const [isNewProject, setIsNewProject] = useState(false)

  const editButtonRef = useRef<HTMLButtonElement>(null)

  const startEditing = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setDraft(title)
    setDraftProject(project)
    setIsNewProject(false)
    setIsEditing(true)
  }

  const stopEditing = () => {
    setIsEditing(false)
    editButtonRef.current?.focus()
  }

  const saveEdit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const newTitle = draft.trim()
    const newProject = draftProject.trim()

    const changes: Partial<Task> = {}
    if (newTitle && newTitle !== title) changes.title = newTitle
    if (newProject && newProject !== project) changes.project = newProject

    if (changes.title || changes.project) onEdit(id, changes)
    stopEditing()
  }

  const startNewProject = () => {
    setDraftProject("")
    setIsNewProject(true)
  }

  const cancelNewProject = () => {
    setDraftProject(project)
    setIsNewProject(false)
  }

  const handleRename = (event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)

  const handleRenameStop = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") stopEditing()
  }

  return {
    isEditing,
    draft,
    draftProject,
    setDraftProject,
    isNewProject,
    startNewProject,
    cancelNewProject,
    editButtonRef,
    startEditing,
    saveEdit,
    handleRename,
    handleRenameStop,
  }
}

export default useEditTask
