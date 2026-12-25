import type { SubmitEvent } from "react"
import AuthHeader from "@/components/auth/AuthHeader"
import AuthIntro from "@/components/auth/AuthIntro"
import LoginForm from "@/components/forms/LoginForm"
import styles from "@/styles/pages/Auth.module.scss"

const Login = () => {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => event.preventDefault()

  return (
    <main className={styles["auth-page"]}>
      <title>Sign in · Taskboard</title>
      <AuthHeader title="Welcome back." description="Sign in to see your tasks." />
      <AuthIntro
        title="Small app, whole stack."
        description="A task manager built to practise FastAPI routes, validation, a database and JWT auth, with a React front end on top."
        codeSnippet={"POST /auth/login returns { access_token }"}
      />
      <LoginForm onSubmit={handleSubmit} />
    </main>
  )
}

export default Login
