import type { ReactNode } from "react"
import styles from "@/styles/components/FieldMessage.module.scss"

type FieldMessageProps = {
  id: string
  tone?: "hint" | "error"
  children: ReactNode
}

const FieldMessage = ({ id, tone = "hint", children }: FieldMessageProps) => (
  <p id={id} role={tone === "error" ? "alert" : undefined} className={[styles.message, styles[tone]].join(" ")}>
    {children}
  </p>
)

export default FieldMessage
