import AuthLogo from "./AuthLogo"
import styles from "@/styles/components/AuthHeader.module.scss"

type AuthHeaderProps = {
  title: string
  description: string
}

const AuthHeader = ({ title, description }: AuthHeaderProps) => {
  return (
    <div className={styles["auth-header"]}>
      <AuthLogo />
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default AuthHeader
