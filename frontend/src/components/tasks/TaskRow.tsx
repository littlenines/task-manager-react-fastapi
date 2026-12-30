import type { Project } from "@/types/project"
import Checkbox from "../ui/Checkbox"
import TextField from "../ui/TextField"
import Pill from "../ui/Pill"
import IconButton from "../ui/IconButton"
import DateField from "../ui/DateField"
import ProjectField from "./ProjectField"
import { TrashIcon, PencilIcon, CheckIcon } from "../icons"
import useEditTask from "@/hooks/useEditTask"
import type { Task } from "@/types/task"
import { classNames } from "@/utils/classNames"
import { formatDue, getToday, isPast } from "@/utils/dates"
import styles from "@/styles/components/TasksList.module.scss"

type TaskRowProps = {
  id: number
  done: boolean | undefined
  onToggle: (id: number) => void
  onEdit: (id: number, changes: Partial<Task>) => void
  title: string
  project: string
  projects: Project[]
  due: string | null
  onDelete: (id: number) => void
}

const TaskRow = ({ id, done, onToggle, onEdit, title, project, projects, due, onDelete }: TaskRowProps) => {
  const today = getToday()
  const dueDate = due && formatDue(due, today)
  const isOverdue = !!due && !done && isPast(due, today)
  const dueLabel = isOverdue ? `Overdue · ${dueDate}` : dueDate
  const dueClass = classNames(styles["tasks-list-date"], isOverdue && styles["tasks-list-date--overdue"])

  const {
    isEditing,
    draft,
    draftProject,
    setDraftProject,
    isNewProject,
    startNewProject,
    cancelNewProject,
    draftDue,
    setDraftDue,
    editButtonRef,
    startEditing,
    saveEdit,
    handleRename,
    handleRenameStop,
  } = useEditTask({ id, title, project, due, projects, onEdit })

  const formId = `edit-task-${id}`

  const editLabel = isEditing ? "Save task" : "Edit task"
  const editIcon = isEditing ? <CheckIcon /> : <PencilIcon />
  const handleEditClick = isEditing ? undefined : startEditing

  const checkboxLabel = `Mark as ${done ? "not done" : "done"}: ${title}`

  const handleToggle = () => onToggle(id)
  const handleDelete = () => onDelete(id)

  return (
    <li>
      <Checkbox
        checked={done}
        onChange={handleToggle}
        label={title}
        aria-label={checkboxLabel}
        hideLabel={isEditing}
        className={styles["tasks-list-check"]}
      />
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
          <DateField value={draftDue} onChange={setDraftDue} />
        </form>
      ) : (
        <>
          <Pill className={styles["tasks-list-pill"]}>{project}</Pill>
          {dueDate && (
            <time dateTime={due} className={dueClass}>
              {dueLabel}
            </time>
          )}
          {import.meta.env.DEV && <span className={styles["tasks-list-id"]}>#{id}</span>}
        </>
      )}
      <IconButton
        label={editLabel}
        ref={editButtonRef}
        type="submit"
        form={formId}
        onClick={handleEditClick}
        className={styles["tasks-list-edit"]}
        icon={editIcon}
      />
      <IconButton
        label="Delete task"
        variant="danger"
        onClick={handleDelete}
        className={styles["tasks-list-delete"]}
        icon={<TrashIcon />}
      />
    </li>
  )
}

export default TaskRow
