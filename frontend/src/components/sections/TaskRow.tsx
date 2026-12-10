import Checkbox from "../ui/Checkbox"
import Pill from "../ui/Pill"
import IconButton from "../ui/IconButton"
import { TrashIcon } from "../icons"
import styles from "@/styles/components/TasksList.module.scss"

type TaskRowProps = {
    id: number
    done: boolean | undefined
    onToggle: (id: number) => void
    title: string
    project: string
    due: string | null
    onDelete: (id: number) => void
}

const TaskRow = ({id, done, onToggle, title, project, due, onDelete}: TaskRowProps) => {
  return (
    <li>
      <Checkbox
        checked={done}
        onChange={() => onToggle(id)}
        label={title}
        className={styles["tasks-list-check"]}
      />
      <Pill className={styles["tasks-list-pill"]}>{project}</Pill>
      {due && (
        <time dateTime={due} className={styles["tasks-list-date"]}>
          {due}
        </time>
      )}
      {import.meta.env.DEV && <span className={styles["tasks-list-id"]}>#{id}</span>}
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
