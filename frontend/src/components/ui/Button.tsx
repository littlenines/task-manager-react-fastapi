import type { ComponentProps } from "react"
import Loader from "./Loader"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Button.module.scss"

type ButtonProps = ComponentProps<"button"> & {
  isLoading?: boolean
  fullWidth?: boolean
  variant?: "primary" | "quiet" | "link" | "danger" | "inverse"
}

const Button = ({
  children,
  variant = "primary",
  type = "button",
  isLoading = false,
  fullWidth = false,
  disabled = false,
  className,
  ...props
}: ButtonProps) => {
  const classes = classNames(styles.button, styles[`variant-${variant}`], fullWidth && styles["full-width"], className)

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={classes}
      aria-busy={isLoading || undefined}
      {...props}
    >
      <span className={isLoading ? styles.hidden : undefined}>{children}</span>
      {isLoading && <Loader className={styles.spinner} />}
    </button>
  )
}

export default Button
