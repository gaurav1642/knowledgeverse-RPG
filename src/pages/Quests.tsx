import { motion } from 'framer-motion'
import { Scroll, CheckCircle, Circle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useGame } from '@/hooks/useGame'

export function Quests() {
  const { state } = useGame()
  const { dailyQuests } = state
  const completed = dailyQuests.filter((q) => q.completed).length

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold flex items-center gap-2">
          <Scroll className="h-6 w-6 text-gold" />
          Daily Quests
        </h1>
        <p className="text-muted-foreground mt-1">Resets every day at midnight. Complete quests for XP and Gold rewards.</p>
      </div>

      <Card className="glow-gold">
        <CardContent className="p-4 flex items-center justify-between">
          <span className="text-sm">Today's Progress</span>
          <Badge variant="gold">{completed}/{dailyQuests.length} Complete</Badge>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {dailyQuests.map((quest, i) => (
          <motion.div key={quest.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className={quest.completed ? 'border-success/30 bg-success/5' : ''}>
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  {quest.completed ? (
                    <CheckCircle className="h-6 w-6 text-success shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{quest.title}</h3>
                      <div className="flex gap-2">
                        <Badge variant="gold">+{quest.xpReward} XP</Badge>
                        <Badge variant="secondary">+{quest.goldReward} 🪙</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{quest.description}</p>
                    <div className="flex items-center gap-3">
                      <Progress
                        value={(quest.progress / quest.target) * 100}
                        color={quest.completed ? 'bg-success' : 'bg-primary'}
                        className="flex-1 h-2"
                      />
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {quest.progress}/{quest.target}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
