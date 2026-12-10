import type { ReactNode } from "react"
import SkipLink from "./ui/SkipLink"
import Sidebar from "./layout/Sidebar"
import type { Project } from "./layout/ProjectNav"
import styles from "@/styles/components/Layout.module.scss"

type AppShellProps = {
  header?: ReactNode
  projects: Project[]
  allCount: number
  children: ReactNode
}

const AppShell = ({ header, projects, allCount, children }: AppShellProps) => {
  return (
    <div className={styles["app-shell"]}>
      <SkipLink />
      {header}
      <Sidebar projects={projects} allCount={allCount} />
      <main id="main" tabIndex={-1} className={styles.main}>
        {children}
      </main>
    </div>
  )
}

export default AppShell
