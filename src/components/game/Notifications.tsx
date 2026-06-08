import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Trophy, Coins, Star, Target, Flame } from 'lucide-react'
import { useGame } from '@/hooks/useGame'
import type { Notification } from '@/types'

const icons = {
  xp: Sparkles,
  gold: Coins,
  achievement: Trophy,
  level_up: Star,
  quest: Target,
  streak: Flame,
}

const colors = {
  xp: 'border-purple-500/50 bg-purple-500/10',
  gold: 'border-gold/50 bg-gold/10',
  achievement: 'border-gold/50 bg-gold/10',
  level_up: 'border-purple-500/50 bg-purple-500/20',
  quest: 'border-success/50 bg-success/10',
  streak: 'border-orange-500/50 bg-orange-500/10',
}

function NotificationItem({ notification, onDismiss }: { notification: Notification; onDismiss: () => void }) {
  const Icon = icons[notification.type]
  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.8 }}
      onClick={onDismiss}
      className={`pointer-events-auto flex items-center gap-3 rounded-xl border p-4 shadow-xl backdrop-blur-md cursor-pointer ${colors[notification.type]}`}
    >
      <Icon className="h-5 w-5 shrink-0 text-gold" />
      <div className="min-w-0">
        <p className="font-display text-sm font-semibold">{notification.title}</p>
        <p className="text-xs text-muted-foreground truncate">{notification.message}</p>
      </div>
      {notification.amount !== undefined && (
        <span className="font-display text-sm font-bold text-gold">+{notification.amount}</span>
      )}
    </motion.div>
  )
}

export function Notifications() {
  const { notifications, dismissNotification, state } = useGame()
  if (!state.settings.animations) return null

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 w-72 pointer-events-none">
      <AnimatePresence>
        {notifications.map((n) => (
          <NotificationItem key={n.id} notification={n} onDismiss={() => dismissNotification(n.id)} />
        ))}
      </AnimatePresence>
    </div>
  )
}
