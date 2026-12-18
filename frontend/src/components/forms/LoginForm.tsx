import type { SubmitEvent } from "react"
import BaseForm from "./BaseForm"
import TextField from "../ui/TextField"

type LoginFormProps = {
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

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
      <TextField label="Email" type="email" name="email" autoComplete="username" placeholder="you@example.com" />
      <TextField label="Password" type="password" name="password" autoComplete="current-password" placeholder="At least 8 characters" />
    </BaseForm>
  )
}

export default LoginForm
