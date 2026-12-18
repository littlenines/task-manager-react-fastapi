import MobileLogin from "@/components/sections/MobileLogin"
import styles from "@/styles/pages/Auth.module.scss"

const Login = () => {
  return (
    <main className={styles["auth-page"]}>
      <MobileLogin/>
    </main>
  )
}

export default Login
