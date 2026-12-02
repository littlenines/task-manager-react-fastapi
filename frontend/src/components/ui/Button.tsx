import type { ComponentProps } from "react"
import Loader from "./Loader"
import styles from "@/styles/components/Button.module.scss"

type ButtonProps = ComponentProps<"button"> & {
  isLoading?: boolean
  variant?: "primary" | "quiet" | "link"
}

const Button = ({
  children,
  variant = "primary",
  type = "button",
  isLoading = false,
  disabled = false,
  className,
  ...props
}: ButtonProps) => {
  const classes = [styles.button, styles[`variant-${variant}`], className].filter(Boolean).join(" ")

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
