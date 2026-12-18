import Logo from "../ui/Logo"
import styles from "@/styles/components/AuthLogo.module.scss"

const AuthLogo = () => {
  return (
    <div className={styles["auth-logo"]}>
      <Logo size="lg" />
      Taskboard
    </div>
  )
}

export default AuthLogo
