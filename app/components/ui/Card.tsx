import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export const Card = ({ children, className, onClick }: CardProps) => (
  <div
    onClick={onClick}
    className={cn(
      'bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden',
      onClick && 'cursor-pointer hover:shadow-md transition-shadow',
      className
    )}
  >
    {children}
  </div>
)