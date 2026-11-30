import { Icon, type IconProps } from "./Icon"

export function PencilIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19z" />
      <path d="m14 7 3 3" />
    </Icon>
  )
}
