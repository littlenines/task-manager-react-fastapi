import SkipLink from "./ui/SkipLink"
import MobileHeader from "./layout/MobileHeader"
import Sidebar from "./layout/Sidebar"
import TopSection from "./sections/TopSection"
import { useFilters } from "@/hooks/useFilters"
import styles from "@/styles/components/Layout.module.scss"

const AppShell = () => {
  const { status, linkTo } = useFilters()

  const segments = [
    { text: "All", to: linkTo("status"), active: !status },
    { text: "Open", to: linkTo("status", "open"), active: status === "open" },
    { text: "Done", to: linkTo("status", "done"), active: status === "done" },
  ]

  const projects = [
    { name: "Learning", count: 2 },
    { name: "Work", count: 7 },
    { name: "Home", count: 1 },
  ]

  const openCount = projects.reduce((sum, { count }) => sum + count, 0)

  return (
    <div className={styles["app-shell"]}>
      <SkipLink />
      <MobileHeader segments={segments} projects={projects} />
      <Sidebar projects={projects} allCount={openCount} />
      <main id="main" tabIndex={-1} className={styles.main}>
        <TopSection segments={segments} />
      </main>
    </div>
  )
}

export default AppShell
