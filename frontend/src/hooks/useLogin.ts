import { useState, type ChangeEvent, type SubmitEvent } from "react"
import { loginUser, type LoginProps } from "@/api/auth"

const useLogin = () => {
  const [login, setLogin] = useState<LoginProps>({ email: "", password: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formError, setFormError] = useState("")

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setLogin((current) => ({ ...current, [name]: value }))
  }

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    setFormError("")
    setIsSubmitting(true)

    try {
      await loginUser(login)
    } catch (error) {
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
    formError,
    handleChange,
    onSubmit,
  }
}

export default useLogin
