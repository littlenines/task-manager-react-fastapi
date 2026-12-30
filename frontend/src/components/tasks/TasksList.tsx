import type { Project } from "@/types/project"
import type { Task } from "@/types/task"
import TaskRow from "./TaskRow"
import styles from "@/styles/components/TasksList.module.scss"

type TasksListProps = {
  tasks: Task[]
  projects: Project[]
  onToggle: (id: number) => void
  onEdit: (id: number, changes: Partial<Task>) => void
  onDelete: (id: number) => void
}

const TasksList = ({ tasks, projects, onToggle, onEdit, onDelete }: TasksListProps) => {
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
          onEdit={onEdit}
          title={title}
          project={project}
          projects={projects}
          due={due}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TasksList
