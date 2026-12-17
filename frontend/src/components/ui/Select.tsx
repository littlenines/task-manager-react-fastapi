import { useId, useState, useRef, type KeyboardEvent, type MouseEvent, type ComponentProps } from "react"
import { CheckIcon, ChevronDownIcon, PlusIcon } from "../icons"
import { classNames } from "@/utils/classNames"
import styles from "@/styles/components/Select.module.scss"

type OmittedButtonProps = "value" | "onChange" | "onClick" | "onKeyDown" | "onBlur" | "className" | "type" | "role" | "children"

type Options = { name: string; count: number }

type SelectProps = Omit<ComponentProps<"button">, OmittedButtonProps> & {
  label: string
  options: Options[]
  value: string
  variant?: "pill"
  onChange: (name: string) => void
  onNew: () => void
}

const Select = ({ label, options, value, variant, onChange, onNew, ...props }: SelectProps) => {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  const [opensUp, setOpensUp] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const selectRef = useRef<HTMLDivElement>(null)

  const newIndex = options.length

  const open = () => {
    const selectedIndex = options.findIndex((option) => option.name === value)
    setActiveIndex(Math.max(selectedIndex, 0))

    const { top, bottom } = selectRef.current!.getBoundingClientRect()
    const spaceBelow = window.innerHeight - bottom
    const listHeight = (options.length + 1) * 44 + 40

    setOpensUp(spaceBelow < listHeight && top > spaceBelow)
    setIsOpen(true)
  }

  const close = () => setIsOpen(false)

  const pick = (index: number) => {
    if (index === newIndex) onNew()
    else onChange(options[index].name)
    close()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const isArrow = event.key === "ArrowDown" || event.key === "ArrowUp"

    if (!isOpen) {
      if (isArrow) {
        event.preventDefault()
        open()
      }
      return
    }

    if (event.key === "Escape") close()

    if (event.key === "Enter") {
      event.preventDefault()
      pick(activeIndex)
    }

    if (isArrow) {
      event.preventDefault()
      const next = event.key === "ArrowDown" ? activeIndex + 1 : activeIndex - 1
      setActiveIndex(Math.min(Math.max(next, 0), newIndex))
    }
  }

  const optionClass = (index: number) => classNames(styles["select-option"], index === activeIndex && styles["select-option--active"])

  const optionId = (index: number) => `${id}-${index}`
  const listId = `${id}-list`

  const triggerClass = classNames(styles["select-trigger"], variant && styles[`select-trigger--${variant}`])
  const panelClass = classNames(styles["select-panel"], opensUp && styles["select-panel--up"])
  const newOptionClass = classNames(optionClass(newIndex), styles["select-option--new"])

  const controlsId = isOpen ? listId : undefined
  const activeOptionId = isOpen ? optionId(activeIndex) : undefined
  const newOptionId = optionId(newIndex)

  const handleTriggerClick = isOpen ? close : open

  const keepFocus = (event: MouseEvent<HTMLDivElement>) => event.preventDefault()

  const handleOptionClick = (event: MouseEvent<HTMLLIElement>) => pick(Number(event.currentTarget.dataset.index))

  return (
    <div ref={selectRef} className={styles.select} data-testid="select">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={controlsId}
        aria-activedescendant={activeOptionId}
        className={triggerClass}
        onClick={handleTriggerClick}
        onKeyDown={handleKeyDown}
        onBlur={close}
        {...props}
      >
        {value}
        <ChevronDownIcon size={16} className={styles["select-chevron"]} />
      </button>

      {isOpen && (
        <div className={styles["select-popup"]} data-testid="popup" onMouseDown={keepFocus}>
          <div className={styles["select-backdrop"]} onClick={close} />
          <div className={panelClass}>
            <p className={styles["select-title"]} aria-hidden="true">
              {label}
            </p>
            <ul id={listId} role="listbox" aria-label={label}>
              {options.map(({ name, count }, index) => {
                const isSelected = name === value
                const className = optionClass(index)
                const elementId = optionId(index)

                return (
                  <li
                    key={name}
                    id={elementId}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    className={className}
                    onClick={handleOptionClick}
                  >
                    <CheckIcon size={16} className={styles["select-check"]} />
                    {name}
                    <span className={styles["select-count"]}>{count}</span>
                  </li>
                )
              })}
              <li
                id={newOptionId}
                data-index={newIndex}
                role="option"
                aria-selected={false}
                className={newOptionClass}
                onClick={handleOptionClick}
              >
                <PlusIcon size={16} />
                New project…
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default Select
