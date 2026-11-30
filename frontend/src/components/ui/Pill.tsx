import type { ComponentProps } from "react"
import styles from "@/styles/components/Pill.module.scss"

const Pill = ({ children }: ComponentProps<'span'>) => {
    return (
        <span className={styles.pill}>{children}</span>
    )
}

export default Pill