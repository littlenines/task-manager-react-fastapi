const DAY = 24 * 60 * 60 * 1000

export const parseDate = (value: string) => {
  const date = new Date(`${value}T00:00`)

  return Number.isNaN(date.getTime()) ? null : date
}

export const formatDate = (date: Date) => {
  const year = String(date.getFullYear()).padStart(4, "0")
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export const getToday = () => {
  const now = new Date()

  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export const isPast = (due: string, today: Date) => {
  const date = parseDate(due)

  return !!date && date < today
}

export const formatDue = (due: string, today: Date) => {
  const date = parseDate(due)

  if (!date) return null

  const days = Math.round((date.getTime() - today.getTime()) / DAY)

  if (days === 0) return "Today"
  if (days === 1) return "Tomorrow"
  if (days > 1 && days < 7) return date.toLocaleDateString("en-GB", { weekday: "short" })

  const year = date.getFullYear() === today.getFullYear() ? undefined : "numeric"

  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year })
}
