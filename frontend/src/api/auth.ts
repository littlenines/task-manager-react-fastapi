import { api } from "./client"

export type RegisterProps = {
  name: string
  email: string
  password: string
  confirm_password: string
}

export type LoginProps = Omit<RegisterProps, "name" | "confirm_password">

export type RegisterResponse = Pick<RegisterProps, "name" | "email">

export type LoginResponse = {
  access_token: string
  token_type: string
}

export const registerUser = async (register: RegisterProps) => {
  const { data } = await api.post<RegisterResponse>("/auth/register", register)
  return data
}

export const loginUser = async ({ email, password }: LoginProps) => {
  const body = new URLSearchParams({ username: email, password })

  const { data } = await api.post<LoginResponse>("/auth/login", body, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  })

  return data
}
