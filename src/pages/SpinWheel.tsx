import { motion } from 'framer-motion'
import { Gift, Clock3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'

const rewardHints = [
  'XP boost',
  'Gold cache',
  'Rare item',
  'Epic loot',
  'Bonus quest',
  'Skill point',
]

export function SpinWheel() {
  const { state, spinWheel } = useGame()
  const today = new Date().toISOString().split('T')[0]
  const canSpin = state.lastSpinDate !== today

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Spin Wheel</h1>
        <p className="text-muted-foreground">Spin the wheel for bonus rewards, gold, XP, and special quests.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glow-gold">
          <CardHeader>
            <CardTitle>Wheel Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Last spun</p>
                  <p className="font-semibold">{state.lastSpinDate || 'Never'}</p>
                </div>
                <Badge variant={canSpin ? 'gold' : 'secondary'}>{canSpin ? 'Ready' : 'Locked'}</Badge>
              </div>
            </div>

            <Button onClick={spinWheel} disabled={!canSpin} className="w-full">
              <Gift className="h-4 w-4" /> {canSpin ? 'Spin the Wheel' : 'Come back tomorrow'}
            </Button>

            <div className="grid grid-cols-2 gap-2">
              {rewardHints.map((hint) => (
                <motion.div key={hint} whileHover={{ scale: 1.02 }} className="rounded-2xl border border-border p-3 text-xs text-muted-foreground">
                  <p className="font-medium">{hint}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spin Rewards</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 text-muted-foreground">
              <Clock3 className="h-5 w-5" />
              <p>One free spin per day unlocks a reward for your learning journey.</p>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <p className="text-sm text-muted-foreground">Tip:</p>
              <p className="text-sm">Winning a bonus quest adds a special challenge to your real-life quest list.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
