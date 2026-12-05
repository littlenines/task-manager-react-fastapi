import TextField from "../ui/TextField"
import Button from "../ui/Button"
import styles from "@/styles/components/AddBarDesktop.module.scss"

const AddBarDesktop = () => {
  return (
    <section className={styles["add-bar-desktop"]}>
        <TextField label="Add task" hideLabel placeholder="What needs doing?" fullWidth/>
        <Button>Add task</Button>
    </section>
  )
}

export default AddBarDesktop