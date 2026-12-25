import type { SubmitEvent } from "react"
import AuthHeader from "@/components/auth/AuthHeader"
import AuthIntro from "@/components/auth/AuthIntro"
import RegisterForm from "@/components/forms/RegisterForm"
import styles from "@/styles/pages/Auth.module.scss"

const Register = () => {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => event.preventDefault()

  return (
    <main className={styles["auth-page"]}>
      <title>Create account · Taskboard</title>
      <AuthHeader title="Create your account." description="Takes a minute." />
      <AuthIntro
        title="Create your account."
        description="Free, and it takes a minute."
        codeSnippet="POST /auth/register returns 201, or 409 if the email exists"
      />
      <RegisterForm onSubmit={handleSubmit} />
    </main>
  )
}

export default Register
