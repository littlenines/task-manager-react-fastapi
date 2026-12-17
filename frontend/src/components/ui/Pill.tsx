import type { ComponentProps } from "react"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Pill.module.scss"

const Pill = ({ children, className }: ComponentProps<"span">) => {
  const classes = classNames(styles.pill, className)

  return <span className={classes}>{children}</span>
}

export default Pill
