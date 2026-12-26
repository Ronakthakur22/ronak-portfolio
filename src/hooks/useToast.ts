import { createContext, useContext } from 'react'

export interface ToastContextValue {
  showToast: (message: string, tone?: 'success' | 'info') => void
}

export const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
})

export function useToast() {
  return useContext(ToastContext)
}
