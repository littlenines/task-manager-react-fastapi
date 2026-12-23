import AuthLogo from "./AuthLogo"
import PageHeading from "../ui/PageHeading"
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
        <PageHeading>{title}</PageHeading>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default AuthHeader
