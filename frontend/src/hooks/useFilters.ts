import { useSearchParams } from "react-router"

export type Status = "open" | "done"

type FilterKey = "project" | "status"

const useFilters = () => {
  const [params] = useSearchParams()

  const raw = params.get("status")

  const status: Status | undefined = raw === "open" || raw === "done" ? raw : undefined

  const linkTo = (key: FilterKey, value?: string) => {
    const next = new URLSearchParams(params)

    if (value) next.set(key, value)
    else next.delete(key)

    return { search: next.toString() }
  }

  return {
    params,
    project: params.get("project") ?? undefined,
    status,
    linkTo,
  }
}

export default useFilters
