import { useState, useRef, type SubmitEvent, type ChangeEvent, type KeyboardEvent } from "react"

type EditTaskTitleProps = {
  id: number
  title: string
  onRename: (id: number, title: string) => void
}

const useEditTaskTitle = ({ id, title, onRename }: EditTaskTitleProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(title)

  const editButtonRef = useRef<HTMLButtonElement>(null)

  const startEditing = () => {
    setDraft(title)
    setIsEditing(true)
  }

  const stopEditing = () => {
    setIsEditing(false)
    editButtonRef.current?.focus()
  }

  const saveEdit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = draft.trim()

    if (trimmed && trimmed !== title) onRename(id, trimmed)
    stopEditing()
  }

  const handleRename = (event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value)

  const handleRenameStop = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") stopEditing()
  }

  return { isEditing, draft, editButtonRef, startEditing, saveEdit, handleRename, handleRenameStop }
}

export default useEditTaskTitle
