import { useMemo } from "react"
import type { Task } from "@/types/task"
import { useFilters } from "./useFilters"
import { filterByProject, filterByStatus, getProjects, countOpen } from "@/utils/tasks"

const useVisibleTasks = (tasks: Task[]) => {
  const { status, project, linkTo } = useFilters()

  const inProject = useMemo(() => filterByProject(tasks, project), [tasks, project])
  const visibleTasks = useMemo(() => filterByStatus(inProject, status), [inProject, status])
  const projects = useMemo(() => getProjects(tasks), [tasks])

  const segments = [
    { text: "All", to: linkTo("status"), active: !status },
    { text: "Open", to: linkTo("status", "open"), active: status === "open" },
    { text: "Done", to: linkTo("status", "done"), active: status === "done" },
  ]

  return { project, segments, visibleTasks, projects, openCount: countOpen(inProject) }
}

export default useVisibleTasks
