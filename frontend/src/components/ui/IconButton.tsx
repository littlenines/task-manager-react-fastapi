import type { ComponentProps, ReactNode } from "react"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Icon-button.module.scss"

type IconButtonProps = Omit<ComponentProps<"button">, "children" | "aria-label"> & {
  label: string
  icon: ReactNode
  variant?: "default" | "danger" | "primary"
}

const IconButton = ({
  label,
  icon,
  variant = "default",
  type = "button",
  className,
  ...props
}: IconButtonProps) => {
  const classes = classNames(styles["icon-button"], styles[`icon-button--${variant}`], className)

  return (
    <button type={type} aria-label={label} className={classes} {...props}>
      {icon}
    </button>
  )
}

export default IconButton
