import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { useNavigate } from "react-router"
import { registerUser, type RegisterProps } from "@/api/auth"
import { ApiError } from "@/api/axiosError"

const PASSWORD_REGEX = /^.{8,128}$/su
const FIELD_BY_STATUS: Record<number, string> = { 400: "confirm_password", 409: "email" }

const useRegister = () => {
  const navigate = useNavigate()

  const [register, setRegister] = useState<RegisterProps>({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState("")

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setRegister((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFieldErrors({})
    setFormError("")

    const isValid = PASSWORD_REGEX.test(register.password.trim())

    if (!register.name.trim()) return setFieldErrors({ name: "Enter your name" })
    if (register.password !== register.confirm_password) return setFieldErrors({ confirm_password: "Passwords don't match" })
    if (!isValid) return setFieldErrors({ password: "Password must be 8 to 128 characters" })

    setIsSubmitting(true)

    try {
      await registerUser(register)
      navigate("/")
    } catch (error) {
      if (!(error instanceof ApiError)) return
      
      const field = FIELD_BY_STATUS[error.status ?? 0]

      if (field) setFieldErrors({ [field]: error.message })
      else if (error.kind === "validation") setFieldErrors(error.fieldErrors)
      else setFormError(error.message)

    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    register,
    isSubmitting,
    fieldErrors,
    formError,
    handleChange,
    onSubmit,
  }
}

export default useRegister
