import type { ComponentProps } from "react"
import styles from "@/styles/components/Pill.module.scss"

const Pill = ({ children, className }: ComponentProps<"span">) => {
  return <span className={[styles.pill, className].filter(Boolean).join(" ")}>{children}</span>
}

export default Pill
