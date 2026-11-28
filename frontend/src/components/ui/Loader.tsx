import styles from "@/styles/components/Loader.module.scss"

type LoaderProps = {
  className?: string
}

const Loader = ({className = ""}: LoaderProps) => {
  return (
    <span className={[styles.loader, className].filter(Boolean).join(' ')}/>
  )
}

export default Loader