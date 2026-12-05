import TextField from "../ui/TextField"
import IconButton from "../ui/IconButton"
import { PlusIcon } from "../icons"
import styles from "@/styles/components/AddBarMobile.module.scss"

const AddBarMobile = () => {
  return (
    <section className={styles["add-bar-mobile"]}>
        <TextField label="Add task" hideLabel placeholder="What needs doing?" fullWidth/>
        <IconButton
            label="Add task"
            variant="primary"
            icon={<PlusIcon size={22} strokeWidth={2.5} />}
            className={styles["add-bar-mobile-button"]}
          />
    </section>
  )
}

export default AddBarMobile