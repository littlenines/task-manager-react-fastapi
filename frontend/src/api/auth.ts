import { api } from "./client"

export type RegisterProps = {
  name: string
  email: string
  password: string
  confirm_password: string
}

export type LoginProps = Omit<RegisterProps, "name" | "confirm_password">

export const registerUser = async (register: RegisterProps) => {
  const { data } = await api.post("/auth/register", register)
  return data
}

export const loginUser = async ({ email, password }: LoginProps) => {
  const body = new URLSearchParams({ username: email, password })

  const { data } = await api.post("/auth/login", body, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  })

  return data
}
