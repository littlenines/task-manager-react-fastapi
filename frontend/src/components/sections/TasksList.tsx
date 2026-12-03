import { memo } from "react"
import Checkbox from "../ui/Checkbox"
import Pill from "../ui/Pill"
import type { Task } from "@/types/task"
import styles from "@/styles/components/TasksList.module.scss"

type TasksListProps = {
  tasks: Task[]
  onToggle: (id: number) => void
}

const TasksList = ({ tasks, onToggle }: TasksListProps) => {
  const hasTasks = !!tasks.length

  if (!hasTasks) return <p className={styles["tasks-list-empty"]}>Nothing here yet. Add a task.</p>

  return (
    <ul className={styles["tasks-list"]}>
      {tasks.map(({ id, title, project, due, done }) => {
        return (
          <li key={id}>
            <Checkbox checked={done} onChange={() => onToggle(id)} label={title} className={styles["tasks-list-check"]} />
            <Pill className={styles["tasks-list-pill"]}>{project}</Pill>
            {due && <time dateTime={due} className={styles["tasks-list-date"]}>{due}</time>}
            <span className={styles["tasks-list-id"]}>#{id}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default memo(TasksList)
