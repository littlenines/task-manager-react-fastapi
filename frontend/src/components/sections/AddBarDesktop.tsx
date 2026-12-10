import type { ChangeEvent, SubmitEvent } from "react"
import TextField from "../ui/TextField"
import Button from "../ui/Button"
import styles from "@/styles/components/AddBarDesktop.module.scss"

type AddBarProps = {
  title: string
  onTitleChange: (event: ChangeEvent<HTMLInputElement>) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

const AddBarDesktop = ({ title, onTitleChange, onSubmit }: AddBarProps) => (
  <form onSubmit={onSubmit} className={styles["add-bar-desktop"]}>
    <TextField label="Add task" hideLabel placeholder="What needs doing?" value={title} onChange={onTitleChange} fullWidth />
    <Button type="submit">Add task</Button>
  </form>
)

export default AddBarDesktop