import { AlertCircleIcon } from "../icons"
import Button from "./Button"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Messages.module.scss"

export type MessageVariant = "info" | "danger" | "success"

type MessageProps = {
  message: string
  variant?: MessageVariant
  role?: "alert"
  actionLabel?: string
  onAction?: () => void
}

const buttonVariants = { info: "inverse", danger: "danger", success: "quiet" } as const

const Messages = ({ message, variant = "info", role, actionLabel, onAction }: MessageProps) => {
  const classes = classNames(styles.messages, styles[`messages--${variant}`])

  return (
    <div role={role} className={classes}>
      <p>
        {variant === "danger" && <AlertCircleIcon className={styles["messages-icon"]} />}
        {message}
      </p>
      {actionLabel && (
        <Button variant={buttonVariants[variant]} onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export default Messages
