import BaseForm from "./BaseForm"
import TextField from "../ui/TextField"
import PasswordField from "../ui/PasswordField"
import Messages from "../ui/Messages"
import useRegister from "@/hooks/useRegister"

const RegisterForm = () => {
  const { register, isSubmitting, fieldErrors, formError, handleChange, onSubmit } = useRegister()

  return (
    <BaseForm
      onSubmit={onSubmit}
      title="Register"
      submitLabel="Create account"
      footerText="Already registered?"
      linkTo="/"
      linkText="Sign in"
      isSubmitting={isSubmitting}
    >
      {formError && <Messages message={formError} variant="danger" role="alert" />}
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        value={register.name}
        onChange={handleChange}
        placeholder="Ada Lovelace"
        error={fieldErrors.name}
        required
      />
      <TextField
        label="Email"
        type="email"
        name="email"
        autoComplete="username"
        value={register.email}
        onChange={handleChange}
        placeholder="you@example.com"
        error={fieldErrors.email}
        required
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        value={register.password}
        onChange={handleChange}
        placeholder="At least 8 characters"
        error={fieldErrors.password}
        required
      />
      <PasswordField
        label="Confirm password"
        name="confirm_password"
        value={register.confirm_password}
        onChange={handleChange}
        autoComplete="new-password"
        error={fieldErrors.confirm_password}
        required
      />
    </BaseForm>
  )
}

export default RegisterForm
