import { isRouteErrorResponse, useRouteError } from "react-router"
import Logo from "@/components/ui/Logo"
import PageHeading from "@/components/ui/PageHeading"
import Button from "@/components/ui/Button"
import ButtonLink from "@/components/ui/ButtonLink"
import CodeSnippet from "@/components/ui/CodeSnippet"
import styles from "@/styles/pages/StatusPage.module.scss"

const getErrorDetails = (error: unknown) => {
  if (isRouteErrorResponse(error)) return { message: `${error.status} ${error.statusText}` }
  if (error instanceof Error) return { message: error.message, stack: error.stack }

  return { message: JSON.stringify(error) ?? String(error) }
}

const ErrorScreen = () => {
  const error = useRouteError()
  const isDev = import.meta.env.DEV
  const { message, stack } = getErrorDetails(error)

  const handleReload = () => {
    window.location.reload()
  }

  return (
    <main className={styles["status-page"]}>
      <title>Error · Taskboard</title>
      <section className={styles["status-page-content"]}>
        <Logo size="lg" />
        <PageHeading>Something went wrong</PageHeading>
        <p>Reload the page. If it keeps happening, try again later.</p>
        <div className={styles["status-page-actions"]}>
          <Button onClick={handleReload}>Reload</Button>
          <ButtonLink to="/tasks" replace variant="quiet">
            Go to tasks
          </ButtonLink>
        </div>
        {isDev && (
          <CodeSnippet>
            {message}
            {"\n"}
            {stack}
          </CodeSnippet>
        )}
      </section>
    </main>
  )
}

export default ErrorScreen
