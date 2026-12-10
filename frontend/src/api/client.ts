import axios, { type AxiosError } from "axios"
import { ApiError, type ApiErrorKind } from "./axiosError"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
})

type ValidationDetail = { loc: (string | number)[]; msg: string }[]
type ErrorBody = { detail?: string | ValidationDetail }

const kindFromStatus = (status: number): ApiErrorKind => {
  if (status === 401) return "unauthorized"
  if (status === 403) return "forbidden"
  if (status === 404) return "not-found"
  if (status === 422) return "validation"
  return "server"
}

const toApiError = (error: AxiosError<ErrorBody>): ApiError => {
  if (!error.response) {
    return new ApiError("network", "Can't reach the server. Check your connection.")
  }

  const { status, data } = error.response

  const kind = kindFromStatus(status)

  if (Array.isArray(data?.detail)) {
    const fieldErrors = Object.fromEntries(data.detail.map(({ loc, msg }) => [String(loc.at(-1)), msg]))

    return new ApiError(kind, "Please check the highlighted fields.", status, fieldErrors)
  }

  const message = typeof data?.detail === "string" ? data.detail : "Something went wrong."

  return new ApiError(kind, message, status)
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error)
    return Promise.reject(axios.isAxiosError(error) ? toApiError(error) : error)
  },
)
