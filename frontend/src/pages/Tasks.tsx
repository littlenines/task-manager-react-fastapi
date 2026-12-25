import { Navigate } from "react-router"
import AppShell from "@/components/AppShell"
import MobileHeader from "@/components/layout/MobileHeader"
import TopSection from "@/components/sections/TopSection"
import AddBarDesktop from "@/components/sections/AddBarDesktop"
import AddBarMobile from "@/components/sections/AddBarMobile"
import TasksList from "@/components/sections/TasksList"
import Messages from "@/components/ui/Messages"
import CodeSnippet from "@/components/ui/CodeSnippet"
import useTasks from "@/hooks/useTasks"
import useAddTask from "@/hooks/useAddTask"
import { useFilters } from "@/hooks/useFilters"
import useVisibleTasks from "@/hooks/useVisibleTasks"

const Tasks = () => {
  const { tasks, error, isLoading, retry, addTask, toggleTask, changeTask, onDelete } = useTasks()
  const addTaskForm = useAddTask(tasks, addTask)

  const { project, segments, visibleTasks, projects, openCount } = useVisibleTasks(tasks)
  const { params, linkTo } = useFilters()

  const isProjectGone = !isLoading && !error && project && !projects.some(({ name }) => name === project)
  const showList = !error || tasks.length > 0

  const snippet = `GET /tasks${params.size ? `?${params}` : ""}`

  return (
    <AppShell
      header={<MobileHeader segments={segments} openedCount={openCount} projects={projects} />}
      projects={projects}
      allCount={tasks.length}
    >
      <title>Tasks · Taskboard</title>
      {isProjectGone && <Navigate to={linkTo("project")} replace />}
      <TopSection segments={segments} openedCount={openCount} project={project} />
      <AddBarDesktop {...addTaskForm} projects={projects} />
      <CodeSnippet>{snippet}</CodeSnippet>
      {error && <Messages message={error} variant="danger" role="alert" actionLabel="Retry" onAction={retry} />}
      {showList && <TasksList tasks={visibleTasks} projects={projects} onToggle={toggleTask} onEdit={changeTask} onDelete={onDelete} />}
      <AddBarMobile {...addTaskForm} projects={projects} />
    </AppShell>
  )
}

export default Tasks
