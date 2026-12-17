import { useState, useRef, type SubmitEvent, type ChangeEvent, type KeyboardEvent, type MouseEvent } from "react"
import type { Task } from "@/types/task"
import { matchProject } from "@/utils/tasks"
import useProjectDraft from "./useProjectDraft"

type EditTaskProps = {
  id: number
  title: string
  project: string
  projects: { name: string; count: number }[]
  onEdit: (id: number, changes: Partial<Task>) => void
}

const useEditTask = ({ id, title, project, projects, onEdit }: EditTaskProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(title)
  const {
    project: draftProject,
    setProject: setDraftProject,
    isNew: isNewProject,
    startNew: startNewProject,
    cancelNew: cancelNewProject,
    reset: resetDraftProject,
  } = useProjectDraft(project)

  const editButtonRef = useRef<HTMLButtonElement>(null)

  const startEditing = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setDraft(title)
    resetDraftProject(project)
    setIsEditing(true)
  }

  const stopEditing = () => {
    setIsEditing(false)
    editButtonRef.current?.focus()
  }

  const saveEdit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const newTitle = draft.trim()
    const newProject = matchProject(projects, draftProject)

    const changes: Partial<Task> = {}
    if (newTitle && newTitle !== title) changes.title = newTitle
    if (newProject && newProject !== project) changes.project = newProject

    if (changes.title || changes.project) onEdit(id, changes)
    stopEditing()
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
