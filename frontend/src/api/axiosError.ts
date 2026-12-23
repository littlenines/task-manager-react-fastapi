export type ApiErrorKind = "network" | "unauthorized" | "forbidden" | "not-found" | "validation" | "server"

export class ApiError extends Error {
  kind: ApiErrorKind
  status?: number
  fieldErrors: Record<string, string>

  constructor(
    kind: ApiErrorKind,
    message: string,
    status?: number,
    fieldErrors: Record<string, string> = {},
  ) {
    super(message)
    this.name = "ApiError"
    this.kind = kind
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

export const isNotFound = (error: unknown) => error instanceof ApiError && error.kind === "not-found"
