import type { ComponentProps } from "react"
import { Link } from "react-router"
import { getButtonClasses, type ButtonStyleProps } from "./Button"

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyleProps

const ButtonLink = ({ variant, fullWidth, className, ...props }: ButtonLinkProps) => {
  const classes = getButtonClasses({ variant, fullWidth, className })

  return <Link className={classes} {...props} />
}

export default ButtonLink
