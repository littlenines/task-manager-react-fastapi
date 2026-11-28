import type { ComponentProps, ReactNode } from 'react'

type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  label: string
  icon: ReactNode
  variant?: 'default' | 'danger' | 'primary'
}

export function IconButton({
  label,
  icon,
  variant = 'default',
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  const classes = ['icon-button', `icon-button--${variant}`, className].filter(Boolean).join(' ')

  return (
    <button type={type} aria-label={label} className={classes} {...props}>
      {icon}
    </button>
  )
}
