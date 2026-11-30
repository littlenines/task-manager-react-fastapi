import type { ComponentProps } from "react"

export type IconProps = ComponentProps<"svg"> & {
  size?: number | string
}

export function Icon({ size = 20, strokeWidth = 2, children, ...props }: IconProps) {
  const labelled = Boolean(props["aria-label"] || props["aria-labelledby"])

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}
