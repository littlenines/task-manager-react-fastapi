import type { ComponentProps } from "react"
import { Link } from "react-router"
import styles from "@/styles/components/Chip.module.scss"

type ChipProps = ComponentProps<typeof Link> & { selected?: boolean }

const Chip = ({ selected = false, className, children, ...props }: ChipProps) => {
  const classes = [styles.chip, selected ? styles.active : undefined, className].filter(Boolean).join(" ")

  return (
    <Link className={classes} aria-current={selected ? "true" : undefined} {...props}>
      {children}
    </Link>
  )
}

export default Chip
