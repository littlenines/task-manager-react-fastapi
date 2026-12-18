import type { ChangeEvent, SubmitEvent } from "react"
import TextField from "../ui/TextField"
import IconButton from "../ui/IconButton"
import { PlusIcon } from "../icons"
import DateField from "../ui/DateField"
import ProjectField from "./ProjectField"
import styles from "@/styles/components/AddBarMobile.module.scss"

type AddBarProps = {
  title: string
  onTitleChange: (event: ChangeEvent<HTMLInputElement>) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
  newTaskProject: string
  projects: { name: string; count: number }[]
  isNewProject: boolean
  setNewTaskProject: (name: string) => void
  startNewProject: () => void
  cancelNewProject: () => void
  newTaskDue: string | null
  setNewTaskDue: (due: string | null) => void
}

const AddBarMobile = ({
  title,
  onTitleChange,
  onSubmit,
  newTaskProject,
  projects,
  isNewProject,
  setNewTaskProject,
  startNewProject,
  cancelNewProject,
  newTaskDue,
  setNewTaskDue,
}: AddBarProps) => {
  const isAddDisabled = !newTaskProject.trim()

  return (
    <form onSubmit={onSubmit} className={styles["add-bar-mobile"]}>
      <div className={styles["add-bar-mobile-details"]}>
        <ProjectField
          value={newTaskProject}
          projects={projects}
          isNew={isNewProject}
          onChange={setNewTaskProject}
          onNew={startNewProject}
          onCancel={cancelNewProject}
        />
        <DateField value={newTaskDue} onChange={setNewTaskDue} />
      </div>
      <TextField label="Add task" hideLabel placeholder="What needs doing?" value={title} onChange={onTitleChange} fullWidth />
      <IconButton
        label="Add task"
        variant="primary"
        icon={<PlusIcon size={22} strokeWidth={2.5} />}
        type="submit"
        disabled={isAddDisabled}
        className={styles["add-bar-mobile-button"]}
      />
    </form>
  )
}

export default AddBarMobile
