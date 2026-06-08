import { motion } from 'framer-motion'
import { Progress } from '@/components/ui/progress'
import { useGame } from '@/hooks/useGame'
import { getXpProgress } from '@/utils/xp'

export function XpBar({ compact = false }: { compact?: boolean }) {
  const { state } = useGame()
  const { player } = state
  const { current, required, percentage } = getXpProgress(player.level, player.xp)

  if (compact) {
    return (
      <div className="w-full">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Lv.{player.level}</span>
          <span>{current}/{required} XP</span>
        </div>
        <Progress value={percentage} showShimmer={state.settings.animations} color="bg-gradient-to-r from-purple-600 to-purple-400" />
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm text-gold">LEVEL {player.level}</span>
        <span className="text-xs text-muted-foreground">{current} / {required} XP</span>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Progress
          value={percentage}
          showShimmer={state.settings.animations}
          color="bg-gradient-to-r from-purple-700 via-purple-500 to-gold"
          className="h-4"
        />
      </motion.div>
    </div>
  )
}
