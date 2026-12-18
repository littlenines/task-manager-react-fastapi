import AuthLogo from "./AuthLogo"
import styles from "@/styles/components/AuthIntro.module.scss"

type AuthIntroProps = {
    title: string
    description: string
}

const AuthIntro = ({title, description}: AuthIntroProps) => {
  return (
    <div className={styles["auth-intro"]}>
      <AuthLogo />
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  )
}

export default AuthIntro
