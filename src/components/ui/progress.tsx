import { cn } from '@/utils/cn'

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number
  max?: number
  color?: string
  showShimmer?: boolean
}

export function Progress({ value, max = 100, color = 'bg-primary', showShimmer = false, className, ...props }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className={cn('relative h-3 w-full overflow-hidden rounded-full bg-muted', className)} {...props}>
      <div
        className={cn('h-full rounded-full transition-all duration-500 ease-out', color, showShimmer && 'xp-shimmer')}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
