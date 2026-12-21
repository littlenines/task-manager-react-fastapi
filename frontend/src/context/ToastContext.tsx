import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import Toast from "@/components/ui/Toast"
import type { MessageVariant } from "@/components/ui/Messages"
import styles from "@/styles/components/Toast.module.scss"

type ToastOptions = {
  id?: string
  message: string
  variant?: MessageVariant
  onUndo?: () => void
  onExpire?: () => void
}
export type ToastItem = ToastOptions & { id: string }

const ToastContext = createContext<((toast: ToastOptions) => void) | null>(null)

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const nextId = useRef(0)

  const showToast = useCallback((toast: ToastOptions) => {
    const id = toast.id ?? String(nextId.current++)

    setToasts((current) => {
      const isShown = current.some((item) => item.id === id)
      return isShown ? current : [...current, { ...toast, id }]
    })
  }, [])

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  return (
    <ToastContext value={showToast}>
      {children}
      {createPortal(
        <div role="status" className={styles.toasts}>
          {toasts.map((toast) => (
            <Toast key={toast.id} toast={toast} onClose={removeToast} />
          ))}
        </div>,
        document.body,
      )}
    </ToastContext>
  )
}

export const useToast = () => {
  const showToast = useContext(ToastContext)
  if (!showToast) throw new Error("useToast must be used inside ToastProvider")
  return showToast
}
