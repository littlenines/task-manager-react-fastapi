import type { ComponentProps } from "react"
import { Link } from "react-router"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Chip.module.scss"

type ChipProps = ComponentProps<typeof Link> & { selected?: boolean }

const Chip = ({ selected = false, className, children, ...props }: ChipProps) => {
  const classes = classNames(styles.chip, selected && styles.active, className)

  return (
    <Link className={classes} aria-current={selected ? "true" : undefined} {...props}>
      {children}
    </Link>
  )
}

export default Chip
