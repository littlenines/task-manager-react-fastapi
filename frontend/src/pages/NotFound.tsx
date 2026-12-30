import Logo from "@/components/ui/Logo"
import PageHeading from "@/components/ui/PageHeading"
import ButtonLink from "@/components/ui/ButtonLink"
import styles from "@/styles/pages/StatusPage.module.scss"

const NotFound = () => {
  return (
    <main className={styles["status-page"]}>
      <title>Page not found · Taskboard</title>
      <section className={styles["status-page-content"]}>
        <Logo size="lg" />
        <PageHeading>Page not found</PageHeading>
        <p>That page does not exist or has moved.</p>
        <ButtonLink to="/tasks" replace fullWidth>
          Go to tasks
        </ButtonLink>
      </section>
    </main>
  )
}

export default NotFound
