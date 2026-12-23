import AuthLogo from "./AuthLogo"
import PageHeading from "../ui/PageHeading"
import styles from "@/styles/components/AuthIntro.module.scss"

type AuthIntroProps = {
    title: string
    description: string
}

const AuthIntro = ({title, description}: AuthIntroProps) => {
  return (
    <div className={styles["auth-intro"]}>
      <AuthLogo />
      <PageHeading>{title}</PageHeading>
      <p>{description}</p>
    </div>
  )
}

export default AuthIntro
