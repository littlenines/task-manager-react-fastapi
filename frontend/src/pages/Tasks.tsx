import AppShell from "@/components/AppShell"
import MobileHeader from "@/components/layout/MobileHeader"
import TopSection from "@/components/sections/TopSection"
import AddBarDesktop from "@/components/sections/AddBarDesktop"
import AddBarMobile from "@/components/sections/AddBarMobile"
import TasksList from "@/components/sections/TasksList"
import useTasks from "@/hooks/useTasks"
import useVisibleTasks from "@/hooks/useVisibleTasks"
import { useFilters } from "@/hooks/useFilters"

const Tasks = () => {
  const {
    tasks,
    error,
    title,
    handleTask,
    handleSubmit,
    newTaskProject,
    setNewTaskProject,
    isNewProject,
    startNewProject,
    cancelNewProject,
    toggleTask,
    onRename,
    onDelete,
  } = useTasks()

  const { project, segments, visibleTasks, projects, openCount } = useVisibleTasks(tasks)

  return (
    <AppShell
      header={<MobileHeader segments={segments} openedCount={openCount} projects={projects} />}
      projects={projects}
      allCount={tasks.length}
    >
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
      />
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        <TasksList tasks={visibleTasks} onToggle={toggleTask} onRename={onRename} onDelete={onDelete} />
      )}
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
      />
    </AppShell>
  )
}

export default Tasks
