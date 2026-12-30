import SegmentedControl from "../ui/SegmentedControl"
import type { SegmentedControlProps } from "../ui/SegmentedControl"
import PageHeading from "../ui/PageHeading"
import styles from "@/styles/components/Layout.module.scss"

type TopSectionProps = Omit<SegmentedControlProps, "label"> & {
  openedCount: number
  project?: string
}

const TopSection = ({ segments, openedCount, project }: TopSectionProps) => {
  return (
    <section className={[styles["header-row"], styles["header-row--tablet"]].join(" ")}>
      <div>
        <PageHeading className={styles["header-title"]}>Tasks</PageHeading>
        <p className={styles["header-info"]}>
          {openedCount || 0} open in {project ? project : "all projects"}
        </p>
      </div>
      <SegmentedControl label="Filter by status" segments={segments} />
    </section>
  )
}

export default TopSection
