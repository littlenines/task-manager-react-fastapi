import type { Project } from "@/types/project"
import type { ChangeEvent, KeyboardEvent } from "react"
import TextField from "../ui/TextField"
import Select from "../ui/Select"
import IconButton from "../ui/IconButton"
import { XIcon } from "../icons"
import styles from "@/styles/components/ProjectField.module.scss"

const MAX_LENGTH = 50
const SHOW_COUNTER_FROM = 40

type ProjectFieldProps = {
  value: string
  projects: Project[]
  isNew: boolean
  onChange: (name: string) => void
  onNew: () => void
  onCancel: () => void
}

const ProjectField = ({ value, projects, isNew, onChange, onNew, onCancel }: ProjectFieldProps) => {
  if (!isNew) return <Select label="Project" options={projects} value={value} onChange={onChange} onNew={onNew} />

  const hint = value.length >= SHOW_COUNTER_FROM ? `${value.length}/${MAX_LENGTH}` : undefined

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") onCancel()
  }

  return (
    <div className={styles["project-field"]}>
      <TextField
        label="Project name"
        hideLabel
        placeholder="Project name"
        hint={hint}
        autoFocus
        required
        maxLength={MAX_LENGTH}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <IconButton label="Back to project list" icon={<XIcon />} onClick={onCancel} className={styles["project-field-close"]} />
    </div>
  )
}

export default ProjectField
