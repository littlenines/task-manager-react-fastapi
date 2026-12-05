import { useState, useCallback, useMemo } from "react"
import SkipLink from "./ui/SkipLink"
import MobileHeader from "./layout/MobileHeader"
import Sidebar from "./layout/Sidebar"
import TopSection from "./sections/TopSection"
import AddBarMobile from "./sections/AddBarMobile"
import AddBarDesktop from "./sections/AddBarDesktop"
import TasksList from "./sections/TasksList"
import { useFilters } from "@/hooks/useFilters"
import { tasks as initialTasks } from "@/mocks/tasks"
import type { Task } from "@/types/task"
import styles from "@/styles/components/Layout.module.scss"
// TODO: Cleanup when SQL is done 
const AppShell = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const { status, project, linkTo } = useFilters()

  const segments = [
    { text: "All", to: linkTo("status"), active: !status },
    { text: "Open", to: linkTo("status", "open"), active: status === "open" },
    { text: "Done", to: linkTo("status", "done"), active: status === "done" },
  ]

  const toggleTask = useCallback((id: number) => {
    setTasks((current) => current.map(task => (task.id === id ? {...task, done: !task.done} : task)))
  }, [])

  const inProject = useMemo(() => project ? tasks.filter((task) => task.project === project) : tasks, [tasks, project])

  const openCount = inProject.filter((task) => !task.done).length

  const visibleTasks = useMemo(() => status ? inProject.filter((task) => task.done === (status === "done")) : inProject, [inProject, status])

  const projectNames = [...new Set(tasks.map((task) => task.project))]

  const projects = projectNames.map((name) => ({
    name,
    count: tasks.filter((task) => task.project === name).length,
  }))

  return (
    <div className={styles["app-shell"]}>
      <SkipLink />
      <MobileHeader segments={segments} openedCount={openCount} projects={projects} />
      <Sidebar projects={projects} allCount={tasks.length} />
      <main id="main" tabIndex={-1} className={styles.main}>
        <TopSection segments={segments} openedCount={openCount} project={project} />
        <AddBarDesktop/>
        <TasksList tasks={visibleTasks} onToggle={toggleTask}/>
        <AddBarMobile />
      </main>
    </div>
  )
}

export default AppShell
