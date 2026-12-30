import AuthHeader from "@/components/auth/AuthHeader"
import AuthIntro from "@/components/auth/AuthIntro"
import RegisterForm from "@/components/forms/RegisterForm"
import styles from "@/styles/pages/Auth.module.scss"

const Register = () => {
  return (
    <main className={styles["auth-page"]}>
      <title>Create account · Taskboard</title>
      <AuthHeader title="Create your account." description="Takes a minute." />
      <AuthIntro
        title="Create your account."
        description="Free, and it takes a minute."
        codeSnippet="POST /auth/register returns 201, or 409 if the email exists"
      />
      <RegisterForm />
    </main>
  )
}

export default Register
