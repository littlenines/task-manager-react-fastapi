import AuthLogo from "./AuthLogo"
import PageHeading from "../ui/PageHeading"
import CodeSnippet from "../ui/CodeSnippet"
import styles from "@/styles/components/AuthIntro.module.scss"

type AuthIntroProps = {
    title: string
    description: string
    codeSnippet?: string
}

const AuthIntro = ({title, description, codeSnippet}: AuthIntroProps) => {
  return (
    <div className={styles["auth-intro"]}>
      <AuthLogo />
      <PageHeading>{title}</PageHeading>
      <p>{description}</p>
      {codeSnippet && <CodeSnippet>{codeSnippet}</CodeSnippet>}
    </div>
  )
}

export default AuthIntro
