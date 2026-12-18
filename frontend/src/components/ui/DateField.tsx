import { useRef, type ComponentProps } from "react"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import IconButton from "./IconButton"
import { CalendarIcon, XIcon } from "../icons"
import { classNames } from "@/utils/classNames"
import { formatDate, getToday, parseDate } from "@/utils/dates"
import styles from "@/styles/components/DateField.module.scss"

type DateFieldProps = {
  value: string | null
  onChange: (value: string | null) => void
}

const DateTrigger = ({ value, className, ...props }: ComponentProps<"button">) => {
  const label = value ? `Due date: ${value}` : "Add a due date"
  const content = value || <CalendarIcon />
  const classes = classNames(styles["date-field-trigger"], !!value && styles["date-field-trigger--filled"], className)

  return (
    <button {...props} type="button" aria-label={label} aria-haspopup="dialog" className={classes}>
      {content}
    </button>
  )
}

const DateField = ({ value, onChange }: DateFieldProps) => {
  const pickerRef = useRef<DatePicker>(null)

  const selected = value ? parseDate(value) : null
  const today = getToday()
  const trigger = <DateTrigger />

  const handleChange = (date: Date | null) => onChange(date && formatDate(date))

  const handleClear = () => {
    onChange(null)
    pickerRef.current?.setFocus()
  }

  return (
    <div className={styles["date-field"]}>
      <DatePicker
        ref={pickerRef}
        selected={selected}
        onChange={handleChange}
        minDate={today}
        customInput={trigger}
        dateFormat="d MMM yyyy"
        popperPlacement="bottom-end"
        showPopperArrow={false}
        preventOpenOnFocus
      />
      {selected && (
        <IconButton label="Clear date" icon={<XIcon size={16} />} onClick={handleClear} className={styles["date-field-clear"]} />
      )}
    </div>
  )
}

export default DateField
