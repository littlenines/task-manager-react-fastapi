import Logo from "@/components/ui/Logo"
import TextField from "@/components/ui/TextField"
import Button from "@/components/ui/Button"
import { Link } from "react-router"
import styles from "@/styles/components/MobileAuth.module.scss"

const MobileLogin = () => {
  return (
    <div className={styles["auth-content"]}>
      <div className={styles["auth-logo"]}>
        <Logo size="lg" />
        Taskboard
      </div>

      <div className={styles["auth-header"]}>
        <h1>Welcome back.</h1>
        <p>Sign in to see your tasks.</p>
      </div>

      <form className={styles["auth-form"]}>
        <TextField label="Email" type="email" name="email" autoComplete="username" placeholder="you@example.com" />
        <TextField label="Password" type="password" name="password" autoComplete="current-password" placeholder="At least 8 characters" />
        <Button fullWidth type="submit">Sign in</Button>
      </form>

      <div className={styles["auth-footer"]}>
        <p>New here?</p>
        <Link to="/register">Create an account</Link>
      </div>
    </div>
  )
}

export default MobileLogin
