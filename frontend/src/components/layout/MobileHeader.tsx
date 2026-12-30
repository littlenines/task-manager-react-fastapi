import Button from "../ui/Button"
import Chip from "../ui/Chip"
import SegmentedControl from "../ui/SegmentedControl"
import useFilters from "@/hooks/useFilters"
import PageHeading from "../ui/PageHeading"
import type { SegmentedControlProps } from "../ui/SegmentedControl"
import type { Project } from "@/types/project"
import styles from "@/styles/components/Layout.module.scss"

type MobileHeaderProps = Omit<SegmentedControlProps, "label"> & {
  projects: Project[]
  openedCount: number
}

const MobileHeader = ({ segments, projects, openedCount }: MobileHeaderProps) => {
  const { project, linkTo } = useFilters()

  return (
    <header className={styles["header-mobile"]}>
      <div className={styles["header-row"]}>
        <div>
          <PageHeading className={styles["header-title"]}>Tasks</PageHeading>
          <p className={styles["header-info"]}>
            {openedCount || 0} open in {project ? project : "all projects"}
          </p>
        </div>
        <Button variant="link">Sign out</Button>
      </div>
      <nav aria-label="Projects" className={styles["header-nav"]}>
        <Chip to={linkTo("project")} selected={!project}>
          All
        </Chip>
        {projects.map(({ name }) => (
          <Chip key={name} to={linkTo("project", name)} selected={name === project}>
            {name}
          </Chip>
        ))}
      </nav>
      <SegmentedControl label="Filter by status" segments={segments} />
    </header>
  )
}

export default MobileHeader
