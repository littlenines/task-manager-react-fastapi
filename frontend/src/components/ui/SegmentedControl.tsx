import type { ComponentProps } from "react"
import { Link } from "react-router"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/SegmentedControl.module.scss"

type Segment = ComponentProps<typeof Link> & {
  text: string
  active?: boolean
}

export type SegmentedControlProps = {
  label: string
  segments: Segment[]
}

const SegmentedControl = ({ label, segments }: SegmentedControlProps) => {
  return (
    <nav aria-label={label} className={styles["segmented-control"]}>
      {segments.map(({ text, active = false, className, ...linkProps }, index) => {
        const linkClass = classNames(styles["segmented-control-link"], active && styles.active, className)

        return (
          <Link key={index} aria-current={active ? "true" : undefined} className={linkClass} {...linkProps}>
            {text}
          </Link>
        )
      })}
    </nav>
  )
}

export default SegmentedControl
