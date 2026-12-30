import { useState } from 'react'

interface ToastNotification {
  id: number
  message: string
}

export const useToastNotification = () => {
  const [notification, setNotification] = useState<ToastNotification | null>(null)

  const notify = (message: string) => {
    setNotification((before) => ({ id: (before?.id ?? 0) + 1, message }))
  }

  const dismissNotification = () => setNotification(null)

  return { notification, notify, dismissNotification }
}
