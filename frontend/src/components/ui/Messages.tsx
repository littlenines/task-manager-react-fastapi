import { AlertCircleIcon } from "../icons"
import Button from "./Button"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Messages.module.scss"

type MessageProps = {
  message: string
  variant?: "info" | "danger" | "success"
  onEvent?: () => void
}

const Messages = ({ message, variant = "info", onEvent }: MessageProps) => {
  const isDanger = variant === "danger"
  const classes = classNames(styles.messages, styles[`messages--${variant}`])

  return (
    <div role="alert" className={classes}>
      <p>
        {isDanger && <AlertCircleIcon className={styles["messages-icon"]} />}
        {message}
      </p>
      {isDanger && onEvent && (
        <Button variant="danger" onClick={onEvent}>
          Retry
        </Button>
      )}
    </div>
  )
}

export default Messages
