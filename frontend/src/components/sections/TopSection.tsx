import SegmentedControl from "../ui/SegmentedControl"
import type { SegmentedControlProps } from "../ui/SegmentedControl"
import styles from "@/styles/components/Layout.module.scss"

type TopSectionProps = Omit<SegmentedControlProps, "label"> & {
  openedCount: number
  project?: string
}

const TopSection = ({ segments, openedCount, project }: TopSectionProps) => {
  return (
    <section className={[styles["header-row"], styles["header-row--tablet"]].join(" ")}>
      <div>
        <h1 className={styles["header-title"]}>Tasks</h1>
        <p className={styles["header-info"]}>{openedCount || 0} open in {project ? project : "all projects"}</p>
      </div>
      <SegmentedControl label="Filter by status" segments={segments} />
    </section>
  )
}

export default TopSection
