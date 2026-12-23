import type { ComponentProps, ReactNode } from "react"
import Loader from "./Loader"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Icon-button.module.scss"

type IconButtonProps = Omit<ComponentProps<"button">, "children" | "aria-label"> & {
  label: string
  icon: ReactNode
  variant?: "default" | "danger" | "primary"
  isLoading?: boolean
}

const IconButton = ({
  label,
  icon,
  variant = "default",
  type = "button",
  isLoading = false,
  disabled = false,
  className,
  ...props
}: IconButtonProps) => {
  const classes = classNames(styles["icon-button"], styles[`icon-button--${variant}`], className)

  return (
    <button
      type={type}
      aria-label={label}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={classes}
      {...props}
    >
      {isLoading ? <Loader /> : icon}
    </button>
  )
}

export default IconButton
