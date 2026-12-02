import type { ComponentProps } from "react"
import { Link } from "react-router"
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
      {segments.map(({ text, active = false, className, ...linkProps }, index) => (
        <Link
          key={index}
          aria-current={active ? "true" : undefined}
          className={[
            styles["segmented-control-link"],
            active ? styles.active : undefined,
            className,
          ].filter(Boolean).join(" ")}
          {...linkProps}
        >
          {text}
        </Link>
      ))}
    </nav>
  )
}

export default SegmentedControl
