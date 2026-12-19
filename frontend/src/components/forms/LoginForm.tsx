import type { SubmitEvent } from "react"
import BaseForm from "./BaseForm"
import Messages from "../ui/Messages"
import TextField from "../ui/TextField"
import PasswordField from "../ui/PasswordField"

type LoginFormProps = {
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

// const error = "Wrong email or password."
const error = ""

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  return (
    <BaseForm
      onSubmit={onSubmit}
      title="Sign in"
      submitLabel="Sign in"
      footerText="New here?"
      linkTo="/register"
      linkText="Create an account"
    >
      {!!error && <Messages message={error} variant="danger" role="alert" />}
      <TextField label="Email" type="email" name="email" autoComplete="username" placeholder="you@example.com" />
      <PasswordField label="Password" name="password" autoComplete="current-password" placeholder="At least 8 characters" />
    </BaseForm>
  )
}

export default LoginForm
