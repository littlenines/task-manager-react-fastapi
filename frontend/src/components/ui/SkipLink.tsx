import styles from "@/styles/components/SkipLink.module.scss"

const SkipLink = () => {
  return (
    <a href="#main" className={styles["skip-link"]}>
      Skip to main content
    </a>
  )
}

export default SkipLink
