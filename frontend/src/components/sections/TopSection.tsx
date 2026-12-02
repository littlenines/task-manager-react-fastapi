import SegmentedControl from "../ui/SegmentedControl"
import type { SegmentedControlProps } from "../ui/SegmentedControl"
import styles from "@/styles/components/Layout.module.scss"

const TopSection = ({ segments }: Omit<SegmentedControlProps, "label">) => {
  return (
    <section className={[styles["header-row"], styles["header-row--hidden"]].join(" ")}>
      <div>
        <h1 className={styles["header-title"]}>Tasks</h1>
        <p className={styles["header-info"]}>4 open in all projects</p>
      </div>
      <SegmentedControl label="Filter by status" segments={segments} />
    </section>
  )
}

export default TopSection
