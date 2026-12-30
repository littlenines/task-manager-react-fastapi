import type { ChangeEvent, SubmitEvent } from "react"
import type { Project } from "@/types/project"

export type AddBarProps = {
  title: string
  onTitleChange: (event: ChangeEvent<HTMLInputElement>) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
  newTaskProject: string
  projects: Project[]
  isNewProject: boolean
  setNewTaskProject: (name: string) => void
  startNewProject: () => void
  cancelNewProject: () => void
  newTaskDue: string | null
  setNewTaskDue: (due: string | null) => void
  isAdding: boolean
  isAddDisabled: boolean
}
