import type { ComponentProps, ReactNode } from "react"
import { useId } from "react"
import FieldMessage from "./FieldMessage"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/TextField.module.scss"

type OmittedInputProps = "id" | "className" | "aria-label" | "aria-invalid" | "aria-describedby"

type TextFieldProps = Omit<ComponentProps<"input">, OmittedInputProps> & {
  label: string
  hideLabel?: boolean
  hint?: string
  error?: string
  fullWidth?: boolean
  action?: ReactNode
}

const TextField = ({ label, hideLabel = false, hint, error, fullWidth = false, action, ...props }: TextFieldProps) => {
  const fieldId = useId()

  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`

  const describedBy = error ? errorId : hint ? hintId : undefined

  const fieldClasses = classNames(styles["text-field"], fullWidth && styles["text-field--full"])
  const inputClasses = classNames(
    styles["text-field-input"],
    !!action && styles["text-field-input--action"],
    error && styles["text-field-input--error"],
  )

  return (
    <div className={fieldClasses}>
      {!hideLabel && (
        <label htmlFor={fieldId} className={styles["text-field-label"]}>
          {label}
        </label>
      )}
      <div className={styles["text-field-control"]}>
        <input
          id={fieldId}
          type="text"
          className={inputClasses}
          aria-label={hideLabel ? label : undefined}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {action && <div className={styles["text-field-action"]}>{action}</div>}
      </div>
      {error ? (
        <FieldMessage id={errorId} tone="error">
          {error}
        </FieldMessage>
      ) : (
        hint && <FieldMessage id={hintId}>{hint}</FieldMessage>
      )}
    </div>
  )
}

export default TextField
