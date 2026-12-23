import type { ComponentProps } from "react"
import Loader from "./Loader"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Button.module.scss"

export type ButtonVariant = "primary" | "quiet" | "link" | "danger" | "inverse"

export type ButtonStyleProps = {
  variant?: ButtonVariant
  fullWidth?: boolean
  className?: string
}

export const getButtonClasses = ({ variant = "primary", fullWidth = false, className }: ButtonStyleProps) =>
  classNames(styles.button, styles[`variant-${variant}`], fullWidth && styles["full-width"], className)

type ButtonProps = ComponentProps<"button"> &
  ButtonStyleProps & {
    isLoading?: boolean
  }

const Button = ({
  children,
  variant,
  type = "button",
  isLoading = false,
  fullWidth,
  disabled = false,
  className,
  ...props
}: ButtonProps) => {
  const classes = getButtonClasses({ variant, fullWidth, className })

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
