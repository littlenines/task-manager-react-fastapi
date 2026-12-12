import type { Task } from "@/types/task"
import TaskRow from "./TaskRow"
import styles from "@/styles/components/TasksList.module.scss"

type TasksListProps = {
  tasks: Task[]
  onToggle: (id: number) => void
  onRename: (id: number, title: string) => void
  onDelete: (id: number) => void
}

const TasksList = ({ tasks, onToggle, onRename, onDelete }: TasksListProps) => {
  const hasTasks = !!tasks.length

  if (!hasTasks) return <p className={styles["tasks-list-empty"]}>Nothing here yet. Add a task.</p>

  return (
    <ul className={styles["tasks-list"]}>
      {tasks.map(({ id, title, project, due, done }) => (
        <TaskRow
          key={id} 
          id={id}
          done={done}
          onToggle={onToggle}
          onRename={onRename}
          title={title}
          project={project}
          due={due}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TasksList
