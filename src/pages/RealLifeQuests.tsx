import { motion } from 'framer-motion'
import { ClipboardCheck, HeartPulse } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useGame } from '@/hooks/useGame'

export function RealLifeQuests() {
  const { state, completeRealLifeQuest } = useGame()

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Real Life Quests</h1>
        <p className="text-muted-foreground">Track quests that bridge your in-game progress with real-world goals.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {state.realLifeQuests.length > 0 ? state.realLifeQuests.map((quest, index) => (
          <motion.div key={quest.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>
            <Card className={quest.completed ? 'border-success/30 bg-success/5' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle>{quest.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{quest.description}</p>
                  </div>
                  <Badge>{quest.type}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{quest.createdDate}</span>
                  <span>+{quest.xpReward} XP</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-2 text-sm text-muted-foreground">
                    <span>+{quest.goldReward} 🪙</span>
                    <span>+{quest.skillPointReward} SP</span>
                  </div>
                  <Button size="sm" variant={quest.completed ? 'secondary' : 'default'} onClick={() => completeRealLifeQuest(quest.id)} disabled={quest.completed}>
                    {quest.completed ? <ClipboardCheck className="h-4 w-4" /> : <HeartPulse className="h-4 w-4" />} {quest.completed ? 'Completed' : 'Complete'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )) : (
          <Card>
            <CardContent className="text-sm text-muted-foreground">You have no active real-life quests. Spin the wheel or complete challenges to unlock more.</CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
