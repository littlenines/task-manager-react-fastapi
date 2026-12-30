import type { AddBarProps } from "@/types/addBar"
import TextField from "../ui/TextField"
import Button from "../ui/Button"
import DateField from "../ui/DateField"
import ProjectField from "./ProjectField"
import styles from "@/styles/components/AddBarDesktop.module.scss"

const AddBarDesktop = ({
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
  isAdding,
  isAddDisabled,
}: AddBarProps) => {
  return (
    <form onSubmit={onSubmit} className={styles["add-bar-desktop"]}>
      <ProjectField
        value={newTaskProject}
        projects={projects}
        isNew={isNewProject}
        onChange={setNewTaskProject}
        onNew={startNewProject}
        onCancel={cancelNewProject}
      />
      <TextField
        label="New task title"
        name="title"
        hideLabel
        placeholder="What needs doing?"
        value={title}
        onChange={onTitleChange}
        fullWidth
      />
      <DateField value={newTaskDue} onChange={setNewTaskDue} />
      <Button type="submit" disabled={isAddDisabled} isLoading={isAdding}>
        Add task
      </Button>
    </form>
  )
}

export default AddBarDesktop
