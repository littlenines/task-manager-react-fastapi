import Checkbox from "../ui/Checkbox"
import TextField from "../ui/TextField"
import Pill from "../ui/Pill"
import IconButton from "../ui/IconButton"
import { TrashIcon, PencilIcon } from "../icons"
import useEditTaskTitle from "@/hooks/useEditTaskTitle"
import styles from "@/styles/components/TasksList.module.scss"

type TaskRowProps = {
  id: number
  done: boolean | undefined
  onToggle: (id: number) => void
  onRename: (id: number, title: string) => void
  title: string
  project: string
  due: string | null
  onDelete: (id: number) => void
}

const TaskRow = ({ id, done, onToggle, onRename, title, project, due, onDelete }: TaskRowProps) => {
 const {isEditing, draft, editButtonRef, startEditing, saveEdit, handleRename, handleRenameStop} = useEditTaskTitle({id, title, onRename})

  return (
    <li>
      <Checkbox checked={done} onChange={() => onToggle(id)} label={title} hideLabel={isEditing} className={styles["tasks-list-check"]} />
      {isEditing && (
        <form onSubmit={saveEdit} className={styles["tasks-list-edit-form"]}>
          <TextField label="Task title" hideLabel value={draft} onChange={handleRename} onKeyDown={handleRenameStop} autoFocus fullWidth />
        </form>
      )}
      <Pill className={styles["tasks-list-pill"]}>{project}</Pill>
      {due && (
        <time dateTime={due} className={styles["tasks-list-date"]}>
          {due}
        </time>
      )}
      {import.meta.env.DEV && <span className={styles["tasks-list-id"]}>#{id}</span>}
      <IconButton
        label="Edit task"
        ref={editButtonRef}
        onClick={startEditing}
        className={styles["tasks-list-edit"]}
        icon={<PencilIcon />}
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
