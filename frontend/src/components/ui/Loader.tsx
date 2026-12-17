import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Loader.module.scss"

type LoaderProps = {
  className?: string
}

const Loader = ({ className = "" }: LoaderProps) => {
  const classes = classNames(styles.loader, className)

  return <span className={classes} />
}

export default Loader
