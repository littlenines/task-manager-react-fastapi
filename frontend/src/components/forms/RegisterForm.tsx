import type { SubmitEvent } from "react"
import BaseForm from "./BaseForm"
import TextField from "../ui/TextField"
import PasswordField from "../ui/PasswordField"

type LoginFormProps = {
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

const RegisterForm = ({ onSubmit }: LoginFormProps) => {
  return (
    <BaseForm
      onSubmit={onSubmit}
      title="Register"
      submitLabel="Create account"
      footerText="Already registered?"
      linkTo="/"
      linkText="Sign in"
    >
      <TextField label="Name" name="name" autoComplete="name" placeholder="Ada Lovelace" />
      <TextField label="Email" type="email" name="email" autoComplete="username" placeholder="you@example.com" />
      <PasswordField label="Password" name="password" autoComplete="new-password" placeholder="At least 8 characters" />
      <PasswordField label="Confirm password" name="confirmPassword" autoComplete="new-password" />
    </BaseForm>
  )
}

export default RegisterForm
