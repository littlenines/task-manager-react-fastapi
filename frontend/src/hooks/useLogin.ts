import {useState, type ChangeEvent, type SubmitEvent } from "react"
import { loginUser, type LoginProps } from "@/api/auth"
import { ApiError } from "@/api/axiosError"

const useLogin = () => {
  const [login, setLogin] = useState<LoginProps>({ email: "", password: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState("")

  const emailError = fieldErrors.email && "Enter a valid email address"
  const passwordError = fieldErrors.password && "Password must be 8 to 128 characters"

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setLogin((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    setFieldErrors({})
    setFormError("")
    setIsSubmitting(true)

    try {
      await loginUser(login)
    } catch (error) {
      if (error instanceof ApiError && error.kind === "validation") {
        setFieldErrors(error.fieldErrors)
        return
      }

      if (error instanceof Error) {
        setFormError(error.message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    login,
    isSubmitting,
    emailError,
    passwordError,
    formError,
    handleChange,
    onSubmit,
  }
}

export default useLogin
