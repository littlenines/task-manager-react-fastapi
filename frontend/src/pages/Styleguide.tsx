import type { ComponentType } from "react"
import { useState } from "react"
import { useToast } from "@/context/ToastContext"
import IconButton from "@/components/ui/IconButton"
import Button from "@/components/ui/Button"
import Logo from "@/components/ui/Logo"
import Pill from "@/components/ui/Pill"
import Checkbox from "@/components/ui/Checkbox"
import Chip from "@/components/ui/Chip"
import SegmentedControl from "@/components/ui/SegmentedControl"
import TextField from "@/components/ui/TextField"
import Select from "@/components/ui/Select"
import Messages from "@/components/ui/Messages"
import {
  AlertCircleIcon,
  CalendarIcon,
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  type IconProps,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  XIcon,
} from "@/components/icons"
import "@/styles/pages/_styleguide.scss"

type IconSpec = {
  name: string
  Icon: ComponentType<IconProps>
  usage: string
  size: number
  stroke: number
}

const icons: IconSpec[] = [
  { name: "CheckIcon", Icon: CheckIcon, usage: "Checkbox mark", size: 14, stroke: 3.5 },
  { name: "CheckIcon", Icon: CheckIcon, usage: "Logo", size: 20, stroke: 3 },
  { name: "PlusIcon", Icon: PlusIcon, usage: "Mobile add button", size: 22, stroke: 2.5 },
  { name: "TrashIcon", Icon: TrashIcon, usage: "Delete task", size: 20, stroke: 2 },
  { name: "PencilIcon", Icon: PencilIcon, usage: "Edit task title", size: 16, stroke: 2 },
  { name: "CalendarIcon", Icon: CalendarIcon, usage: "Add a due date", size: 20, stroke: 2 },
  { name: "XIcon", Icon: XIcon, usage: "Clear a date, close a toast", size: 16, stroke: 2 },
  { name: "EyeIcon", Icon: EyeIcon, usage: "Show password", size: 20, stroke: 2 },
  { name: "EyeOffIcon", Icon: EyeOffIcon, usage: "Hide password", size: 20, stroke: 2 },
  { name: "AlertCircleIcon", Icon: AlertCircleIcon, usage: "Error banner", size: 20, stroke: 2 },
]

const SEGMENTS = [
  { text: "All", to: "#", active: true },
  { text: "Open", to: "#" },
  { text: "Done", to: "#" },
]

export default function Styleguide() {
  const [project, setProject] = useState("Learning")

  const showToast = useToast()
  const showDeletedToast = () => showToast({ id: "delete", message: "Task deleted", onUndo: () => {} })

  return (
    <main className="styleguide">
      <title>Styleguide · Taskboard</title>
      <h1 className="styleguide__title">Styleguide</h1>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Icons</h2>
        <div className="styleguide__scroll">
          <table className="styleguide__table">
            <thead>
              <tr>
                <th scope="col">Icon</th>
                <th scope="col">Component</th>
                <th scope="col">Used for</th>
                <th scope="col">Size</th>
                <th scope="col">Stroke</th>
              </tr>
            </thead>
            <tbody>
              {icons.map(({ name, Icon, usage, size, stroke }) => (
                <tr key={`${name}-${usage}`}>
                  <td className="styleguide__icon">
                    <Icon size={size} strokeWidth={stroke} />
                  </td>
                  <td className="styleguide__code">{name}</td>
                  <td>{usage}</td>
                  <td>{size}px</td>
                  <td>{stroke}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Icon buttons</h2>
        <div className="styleguide__row">
          <IconButton label="Edit task title" icon={<PencilIcon size={16} />} />
          <IconButton label="Delete task" variant="danger" icon={<TrashIcon />} />
          <IconButton label="Add a due date" icon={<CalendarIcon />} />
          <IconButton label="Clear date" icon={<XIcon size={16} />} />
          <IconButton label="Show password" icon={<EyeIcon />} />
          <IconButton label="Add task" variant="primary" icon={<PlusIcon size={22} strokeWidth={2.5} />} />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Buttons</h2>
        <div className="styleguide__row">
          <Button>Add task</Button>
          <Button isLoading>Add task</Button>
          <Button disabled>Disabled</Button>
          <Button variant="quiet">Quiet</Button>
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Logo</h2>
        <div className="styleguide__row">
          <Logo label="Taskboard" />
          <Logo size="lg" label="Taskboard" />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Pill</h2>
        <div className="styleguide__row">
          <Pill>Learning</Pill>
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Checkbox</h2>
        <div className="styleguide__row">
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Disabled" disabled />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Chip</h2>
        <div className="styleguide__row">
          <Chip to={"#"} replace selected>
            All
          </Chip>
          <Chip to={"#"} replace>
            Learning
          </Chip>
          <Chip to={"#"} replace>
            Work
          </Chip>
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Segmented Control</h2>
        <div className="styleguide__row">
          <SegmentedControl label="Filter by status" segments={SEGMENTS} />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Text Field</h2>
        <div className="styleguide__row">
          <TextField label="Email" />
          <TextField label="Error" error="This is an error message" />
          <TextField label="No label" placeholder="No label" hideLabel />
        </div>
        <div className="styleguide__row">
          <TextField label="Full width" fullWidth hint="This is a hint" />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Select</h2>
        <div className="styleguide__row">
          <Select
            label="Project"
            options={[
              { name: "Learning", count: 3 },
              { name: "Work", count: 2 },
              { name: "Home", count: 1 },
            ]}
            value={project}
            onChange={setProject}
            onNew={() => console.log("show the project name field")}
          />
          <Select
            disabled
            label="Disabled"
            options={[
              { name: "Learning", count: 3 },
              { name: "Work", count: 2 },
              { name: "Home", count: 1 },
            ]}
            value={project}
            onChange={setProject}
            onNew={() => console.log("show the project name field")}
          />
          <Select
            variant="pill"
            label="Pill"
            options={[
              { name: "Learning", count: 3 },
              { name: "Work", count: 2 },
              { name: "Home", count: 1 },
            ]}
            value={project}
            onChange={setProject}
            onNew={() => console.log("show the project name field")}
          />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Messages</h2>
        <div className="styleguide__row">
          <Messages message="Can't reach the server. Check your connection." variant="danger" actionLabel="Retry" />
          <Messages message="Your session expired. Sign in again." variant="success" />
          <Messages message="Task deleted" actionLabel="Undo" />
        </div>
      </section>

      <section className="styleguide__section">
        <h2 className="styleguide__heading">Toast</h2>
        <div className="styleguide__row">
          <Button onClick={showDeletedToast}>Show toast</Button>
        </div>
      </section>
    </main>
  )
}
