import useLogin from "@/hooks/useLogin"
import BaseForm from "./BaseForm"
import Messages from "../ui/Messages"
import TextField from "../ui/TextField"
import PasswordField from "../ui/PasswordField"

const LoginForm = () => {
  const { login, isSubmitting, emailError, passwordError, formError, handleChange, onSubmit } = useLogin()

  return (
    <BaseForm
      onSubmit={onSubmit}
      title="Sign in"
      submitLabel="Sign in"
      footerText="New here?"
      linkTo="/register"
      linkText="Create an account"
      isSubmitting={isSubmitting}
    >
      {formError && <Messages message={formError} variant="danger" role="alert" />}
      <TextField
        label="Email"
        type="email"
        name="email"
        autoComplete="username"
        value={login.email}
        onChange={handleChange}
        error={emailError}
        placeholder="you@example.com"
        required
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        value={login.password}
        onChange={handleChange}
        error={passwordError}
        placeholder="At least 8 characters"
        required
      />
    </BaseForm>
  )
}

export default LoginForm
