import { useEffect, useRef, type ComponentProps } from "react"

type PageHeadingProps = Omit<ComponentProps<"h1">, "ref" | "tabIndex">

const PageHeading = (props: PageHeadingProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  return <h1 {...props} ref={headingRef} tabIndex={-1} />
}

export default PageHeading
