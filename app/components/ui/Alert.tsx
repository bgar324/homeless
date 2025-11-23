import { cn } from '@/lib/utils'
import { AlertCircle, CheckCircle, Info, XCircle } from 'lucide-react'

interface AlertProps {
  children: React.ReactNode
  variant?: 'info' | 'success' | 'warning' | 'error'
  className?: string
}

const icons = {
  info: Info,
  success: CheckCircle,
  warning: AlertCircle,
  error: XCircle,
}

export const Alert = ({ children, variant = 'info', className }: AlertProps) => {
  const Icon = icons[variant]

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-lg',
        {
          'bg-blue-50 text-blue-900 border border-blue-200': variant === 'info',
          'bg-green-50 text-green-900 border border-green-200': variant === 'success',
          'bg-yellow-50 text-yellow-900 border border-yellow-200': variant === 'warning',
          'bg-red-50 text-red-900 border border-red-200': variant === 'error',
        },
        className
      )}
    >
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1">{children}</div>
    </div>
  )
}
