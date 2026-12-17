import Checkbox from "../ui/Checkbox"
import TextField from "../ui/TextField"
import Pill from "../ui/Pill"
import IconButton from "../ui/IconButton"
import ProjectField from "./ProjectField"
import { TrashIcon, PencilIcon, CheckIcon } from "../icons"
import useEditTask from "@/hooks/useEditTask"
import type { Task } from "@/types/task"
import styles from "@/styles/components/TasksList.module.scss"

type TaskRowProps = {
  id: number
  done: boolean | undefined
  onToggle: (id: number) => void
  onEdit: (id: number, changes: Partial<Task>) => void
  title: string
  project: string
  projects: { name: string; count: number }[]
  due: string | null
  onDelete: (id: number) => void
}

const TaskRow = ({ id, done, onToggle, onEdit, title, project, projects, due, onDelete }: TaskRowProps) => {
  const {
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
  } = useEditTask({ id, title, project, onEdit })

  const formId = `edit-task-${id}`

  return (
    <li>
      <Checkbox checked={done} onChange={() => onToggle(id)} label={title} hideLabel={isEditing} className={styles["tasks-list-check"]} />
      {isEditing ? (
        <form id={formId} onSubmit={saveEdit} className={styles["tasks-list-edit-form"]}>
          <TextField label="Task title" hideLabel value={draft} onChange={handleRename} onKeyDown={handleRenameStop} autoFocus fullWidth />
          <ProjectField
            value={draftProject}
            projects={projects}
            isNew={isNewProject}
            onChange={setDraftProject}
            onNew={startNewProject}
            onCancel={cancelNewProject}
          />
        </form>
      ) : (
        <>
          <Pill className={styles["tasks-list-pill"]}>{project}</Pill>
          {due && (
            <time dateTime={due} className={styles["tasks-list-date"]}>
              {due}
            </time>
          )}
          {import.meta.env.DEV && <span className={styles["tasks-list-id"]}>#{id}</span>}
        </>
      )}
      <IconButton
        label={isEditing ? "Save task" : "Edit task"}
        ref={editButtonRef}
        type="submit"
        form={formId}
        onClick={isEditing ? undefined : startEditing}
        className={styles["tasks-list-edit"]}
        icon={isEditing ? <CheckIcon /> : <PencilIcon />}
      />
      <IconButton
        label="Delete task"
        variant="danger"
        onClick={() => onDelete(id)}
        className={styles["tasks-list-delete"]}
        icon={<TrashIcon />}
      />
    </li>
  )
}

export default TaskRow
