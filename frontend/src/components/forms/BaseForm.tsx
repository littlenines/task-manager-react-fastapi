import type { ReactNode, SubmitEvent } from "react"
import Button from "../ui/Button"
import { Link } from "react-router"
import styles from "@/styles/components/BaseForm.module.scss"

type BaseFormProps = {
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
  title?: string
  submitLabel: string
  footerText?: string
  linkText?: string
  linkTo?: string
  isSubmitting?: boolean
  children?: ReactNode
}

const BaseForm = ({ onSubmit, title, submitLabel, footerText, linkText, linkTo, isSubmitting = false, children }: BaseFormProps) => {
  return (
    <form onSubmit={onSubmit} className={styles["base-form"]}>
      {title && <h6>{title}</h6>}
      {children}
      <Button fullWidth type="submit" isLoading={isSubmitting}>
        {submitLabel}
      </Button>
      {footerText && (
        <p>
          {footerText} {linkTo && <Link to={linkTo}>{linkText}</Link>}
        </p>
      )}
    </form>
  )
}

export default BaseForm
