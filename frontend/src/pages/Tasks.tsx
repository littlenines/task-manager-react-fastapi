import { Navigate } from "react-router"
import AppShell from "@/components/AppShell"
import MobileHeader from "@/components/layout/MobileHeader"
import TopSection from "@/components/sections/TopSection"
import AddBarDesktop from "@/components/sections/AddBarDesktop"
import AddBarMobile from "@/components/sections/AddBarMobile"
import TasksList from "@/components/sections/TasksList"
import Messages from "@/components/ui/Messages"
import useTasks from "@/hooks/useTasks"
import { useFilters } from "@/hooks/useFilters"
import useVisibleTasks from "@/hooks/useVisibleTasks"

const Tasks = () => {
  const {
    tasks,
    error,
    isLoading,
    title,
    retry,
    handleTask,
    handleSubmit,
    newTaskProject,
    setNewTaskProject,
    isNewProject,
    startNewProject,
    cancelNewProject,
    newTaskDue,
    setNewTaskDue,
    toggleTask,
    changeTask,
    onDelete,
  } = useTasks()

  const { project, segments, visibleTasks, projects, openCount } = useVisibleTasks(tasks)
  const { linkTo } = useFilters()

  const isProjectGone = !isLoading && !error && project && !projects.some(({ name }) => name === project)
  const showList = !error || tasks.length > 0

  return (
    <AppShell
      header={<MobileHeader segments={segments} openedCount={openCount} projects={projects} />}
      projects={projects}
      allCount={tasks.length}
    >
      <title>Tasks · Taskboard</title>
      {isProjectGone && <Navigate to={linkTo("project")} replace />}
      <TopSection segments={segments} openedCount={openCount} project={project} />
      <AddBarDesktop
        title={title}
        onTitleChange={handleTask}
        onSubmit={handleSubmit}
        newTaskProject={newTaskProject}
        projects={projects}
        isNewProject={isNewProject}
        setNewTaskProject={setNewTaskProject}
        startNewProject={startNewProject}
        cancelNewProject={cancelNewProject}
        newTaskDue={newTaskDue}
        setNewTaskDue={setNewTaskDue}
      />
      {error && <Messages message={error} variant="danger" role="alert" actionLabel="Retry" onAction={retry} />}
      {showList && <TasksList tasks={visibleTasks} projects={projects} onToggle={toggleTask} onEdit={changeTask} onDelete={onDelete} />}
      <AddBarMobile
        title={title}
        onTitleChange={handleTask}
        onSubmit={handleSubmit}
        newTaskProject={newTaskProject}
        projects={projects}
        isNewProject={isNewProject}
        setNewTaskProject={setNewTaskProject}
        startNewProject={startNewProject}
        cancelNewProject={cancelNewProject}
        newTaskDue={newTaskDue}
        setNewTaskDue={setNewTaskDue}
      />
    </AppShell>
  )
}

export default Tasks
