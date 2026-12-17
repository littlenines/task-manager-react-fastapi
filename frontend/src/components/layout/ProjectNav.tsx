import { useId } from "react"
import { Link } from "react-router"
import { useFilters } from "@/hooks/useFilters"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/ProjectNav.module.scss"

export type Project = { name: string; count: number }

type ProjectNavProps = {
  projects: Project[]
  allCount: number
}

const ProjectNav = ({ projects, allCount }: ProjectNavProps) => {
  const headingId = useId()

  const { project, linkTo } = useFilters()

  const items = [
    { name: "All", count: allCount, to: linkTo("project"), active: !project },
    ...projects.map(({ name, count }) => ({
      name,
      count,
      to: linkTo("project", name),
      active: name === project,
    })),
  ]

  return (
    <nav aria-labelledby={headingId} className={styles["project-nav"]}>
      <h2 id={headingId} className={styles["project-nav-title"]}>
        Projects
      </h2>
      <ul className={styles["project-nav-items"]}>
        {items.map(({ name, count, to, active }) => {
          const linkClass = classNames(styles["project-nav-link"], active && styles.active)

          return (
            <li key={name}>
              <Link
                to={to}
                className={linkClass}
                aria-label={`${name}, ${count} ${count === 1 ? "task" : "tasks"}`}
                aria-current={active ? "true" : undefined}
              >
                {name}
                <span className={styles["project-nav-count"]}>{count}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default ProjectNav
