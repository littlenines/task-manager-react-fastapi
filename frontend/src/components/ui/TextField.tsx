import type { ComponentProps } from "react"
import { useId } from "react"
import FieldMessage from "./FieldMessage"
import styles from "@/styles/components/TextField.module.scss"

type OmittedInputProps = "id" | "className" | "aria-label" | "aria-invalid" | "aria-describedby"

type TextFieldProps = Omit<ComponentProps<"input">, OmittedInputProps> & {
  label: string
  hideLabel?: boolean
  hint?: string
  error?: string
  fullWidth?: boolean
}

const TextField = ({
  label,
  hideLabel = false,
  hint,
  error,
  fullWidth = false,
  ...props
}: TextFieldProps) => {
  const fieldId = useId()

  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`
  
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined

  const fieldClasses = [styles["text-field"], fullWidth && styles["text-field--full"]].filter(Boolean).join(" ")
  const inputClasses = [styles["text-field-input"], error && styles["text-field-input--error"],].filter(Boolean).join(" ")

  return (
    <div className={fieldClasses}>
      {!hideLabel && <label htmlFor={fieldId} className={styles["text-field-label"]}>{label}</label>}
      <input
        id={fieldId}
        type="text"
        className={inputClasses}
        aria-label={hideLabel ? label : undefined}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {hint && <FieldMessage id={hintId}>{hint}</FieldMessage>}
      {error && <FieldMessage id={errorId} tone="error">{error}</FieldMessage>}
    </div>
  )
}

export default TextField
