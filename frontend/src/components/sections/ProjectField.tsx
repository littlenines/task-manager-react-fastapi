import TextField from "../ui/TextField"
import Select from "../ui/Select"

type ProjectFieldProps = {
  value: string
  projects: { name: string; count: number }[]
  isNew: boolean
  onChange: (name: string) => void
  onNew: () => void
  onCancel: () => void
}

const ProjectField = ({ value, projects, isNew, onChange, onNew, onCancel }: ProjectFieldProps) => {
  if (!isNew) return <Select label="Project" options={projects} value={value} onChange={onChange} onNew={onNew} />

  return (
    <TextField
      label="Project name"
      hideLabel
      placeholder="Project name"
      autoFocus
      required
      maxLength={50}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={(event) => { if (event.key === "Escape") onCancel() }}
    />
  )
}

export default ProjectField
