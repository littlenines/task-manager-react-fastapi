import { useState, useEffect, useRef } from "react"
import Messages from "./Messages"
import type { ToastItem } from "@/context/ToastContext"

type ToastProps = { toast: ToastItem; onClose: (id: string) => void }

  const TOAST_TIME = 1500

const Toast = ({ toast, onClose }: ToastProps) => {
    const [isPaused, setIsPaused] = useState(false)

  const { id, message, variant, onUndo } = toast
  const actionLabel = onUndo && "Undo"

  const pause = () => setIsPaused(true)
  const resume = () => setIsPaused(false)

  const remaining = useRef(TOAST_TIME)

  useEffect(() => {
    if (isPaused) return
    const startedAt = Date.now()
    const timer = setTimeout(() => {
      toast.onExpire?.()
      onClose(toast.id)
    }, remaining.current)

    return () => {
      clearTimeout(timer)
      remaining.current -= Date.now() - startedAt
    }
  }, [isPaused, toast, onClose])

  const handleUndo = () => {
    onUndo?.()
    onClose(id)
  }

  return (
    <div onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume}>
      <Messages message={message} variant={variant} actionLabel={actionLabel} onAction={handleUndo} />
    </div>
  )
}

export default Toast
