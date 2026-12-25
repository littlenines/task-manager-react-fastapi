import type { ReactNode } from "react"
import styles from "@/styles/components/CodeSnippet.module.scss"

const CodeSnippet = ({children}: {children: ReactNode}) => {
  return (
    <div className={styles["code-snippet"]}>{children}</div>
  )
}

export default CodeSnippet