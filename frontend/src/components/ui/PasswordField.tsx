import { useState, type ComponentProps } from "react"
import TextField from "./TextField"
import { EyeIcon, EyeOffIcon } from "../icons"
import IconButton from "./IconButton"

type PasswordFieldProps = Omit<ComponentProps<typeof TextField>, "type" | "action">

const PasswordField = (props: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false)

  const type = isVisible ? "text" : "password"
  const label = isVisible ? "Hide password" : "Show password"

  const icon = isVisible ? <EyeOffIcon /> : <EyeIcon />

  const toggleVisibility = () => setIsVisible((current) => !current)

  const toggle = <IconButton label={label} icon={icon} onClick={toggleVisibility} />

  return <TextField {...props} type={type} action={toggle} />
}

export default PasswordField
