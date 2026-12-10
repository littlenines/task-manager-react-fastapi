import type { ChangeEvent, SubmitEvent } from "react"
import TextField from "../ui/TextField"
import IconButton from "../ui/IconButton"
import { PlusIcon } from "../icons"
import styles from "@/styles/components/AddBarMobile.module.scss"

type AddBarProps = {
  title: string
  onTitleChange: (event: ChangeEvent<HTMLInputElement>) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

const AddBarMobile = ({ title, onTitleChange, onSubmit }: AddBarProps) => (
  <form onSubmit={onSubmit} className={styles["add-bar-mobile"]}>
    <TextField
      label="Add task"
      hideLabel
      placeholder="What needs doing?"
      value={title}
      onChange={onTitleChange}
      fullWidth
    />
    <IconButton
      label="Add task"
      variant="primary"
      icon={<PlusIcon size={22} strokeWidth={2.5} />}
      type="submit"
      className={styles["add-bar-mobile-button"]}
    />
  </form>
)

export default AddBarMobile
