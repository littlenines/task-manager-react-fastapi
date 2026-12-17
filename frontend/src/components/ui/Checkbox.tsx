import type { ComponentProps, ReactNode } from "react"
import { CheckIcon } from "../icons"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Checkbox.module.scss"

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label: ReactNode
  hideLabel?: boolean
}

const ICON_SIZE = 14
const ICON_STROKE_WIDTH = 3.5;

const Checkbox = ({ label, hideLabel = false, className, ...props }: CheckboxProps) => {
  const classes = classNames(styles.checkbox, className)

  return (
    <label className={classes}>
      <span className={styles["checkbox-control"]}>
        <input type="checkbox" className={styles["checkbox-input"]} {...props} />
        <span className={styles["checkbox-box"]} aria-hidden="true">
          <CheckIcon size={ICON_SIZE} strokeWidth={ICON_STROKE_WIDTH} className={styles["checkbox-check"]} />
        </span>
      </span>
      <span className={hideLabel ? styles["checkbox-hidden"] : undefined}>{label}</span>
    </label>
  )
}

export default Checkbox
