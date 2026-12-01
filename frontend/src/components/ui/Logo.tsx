import { CheckIcon } from "@/components/icons"
import styles from "@/styles/components/Logo.module.scss"

type LogoProps = {
  size?: "md" | "lg"
  label?: string
}

const Logo = ({ size = "md", label }: LogoProps) => {
  return (
    <span
      className={[styles.logo, styles[`logo--${size}`]].join(" ")}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <CheckIcon size={18} strokeWidth={3} />
    </span>
  )
}

export default Logo
