import Logo from "../ui/Logo"
import Button from "../ui/Button"
import ProjectNav, { type Project } from "./ProjectNav"
import styles from "@/styles/components/Sidebar.module.scss"

type SidebarProps = {
  projects: Project[]
  allCount: number
}

const Sidebar = ({ projects, allCount }: SidebarProps) => {
  return (
    <aside className={styles.sidebar}>
      <div>
        <div className={styles["sidebar-title"]}>
          <Logo />
          Taskboard
        </div>
        <ProjectNav projects={projects} allCount={allCount} />
      </div>

      <div>
        <p className={styles["sidebar-navigation-email"]}>ada@example.com</p>
        <Button variant="link">Sign out</Button>
      </div>
    </aside>
  )
}

export default Sidebar
