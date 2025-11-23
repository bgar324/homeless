import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  className?: string
  showLabel?: boolean
}

export const Progress = ({ value, max = 100, className, showLabel = true }: ProgressProps) => {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className="w-full">
      <div className={cn('w-full bg-gray-200 rounded-full h-2', className)}>
        <div
          className="bg-orange-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="text-sm text-gray-600 mt-1">
          {value} of {max} ({Math.round(percentage)}%)
        </p>
      )}
    </div>
  )
}
