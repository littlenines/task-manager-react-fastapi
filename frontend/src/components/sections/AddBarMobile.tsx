import TextField from "../ui/TextField"
import IconButton from "../ui/IconButton"
import { PlusIcon } from "../icons"
import DateField from "../ui/DateField"
import ProjectField from "./ProjectField"
import type { AddBarProps } from "./AddBarDesktop"
import styles from "@/styles/components/AddBarMobile.module.scss"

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
  isAdding,
  isAddDisabled,
}: AddBarProps) => {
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
      <TextField label="New task title" name="title" hideLabel placeholder="Add a task" value={title} onChange={onTitleChange} fullWidth />
      <IconButton
        label="Add task"
        variant="primary"
        icon={<PlusIcon size={22} strokeWidth={2.5} />}
        type="submit"
        disabled={isAddDisabled}
        isLoading={isAdding}
        className={styles["add-bar-mobile-button"]}
      />
    </form>
  )
}

export default AddBarMobile
