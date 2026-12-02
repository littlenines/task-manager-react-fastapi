import { useSearchParams } from "react-router"

type FilterKey = "project" | "status"

export const useFilters = () => {
  const [params] = useSearchParams()

  const linkTo = (key: FilterKey, value?: string) => {
    const next = new URLSearchParams(params)

    if (value) next.set(key, value)
    else next.delete(key)

    return { search: next.toString() }
  }

  return {
    project: params.get("project") ?? undefined,
    status: params.get("status") ?? undefined,
    linkTo,
  }
}
