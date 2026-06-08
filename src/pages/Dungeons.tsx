import { motion } from 'framer-motion'
import { ShieldCheck, ArrowRightCircle, XCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useGame } from '@/hooks/useGame'

export function Dungeons() {
  const { state, startDungeon, completeDungeon } = useGame()
  const dungeon = state.currentDungeon
  const completedRooms = dungeon.rooms.filter((room) => room.completed).length
  const bossStage = dungeon.miniBoss.completed ? 'Final Boss' : 'Mini Boss'
  const bossProgress = dungeon.miniBoss.completed ? dungeon.finalBoss.currentQuestionIndex : dungeon.miniBoss.currentQuestionIndex
  const bossTotal = dungeon.miniBoss.completed ? dungeon.finalBoss.questions.length : dungeon.miniBoss.questions.length

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Dungeons</h1>
        <p className="text-muted-foreground">Explore procedural dungeons, clear rooms, and face bosses to earn loot, XP, and gold.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glow-purple">
          <CardHeader>
            <CardTitle>Current Dungeon</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 text-xl">
              <span>{dungeon.themeIcon}</span>
              <div>
                <p className="font-semibold">{dungeon.theme}</p>
                <p className="text-sm text-muted-foreground">Generated {dungeon.generatedDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between">
                <span>Rooms cleared</span>
                <Badge>{completedRooms}/{dungeon.rooms.length}</Badge>
              </div>
              <Progress value={(completedRooms / Math.max(dungeon.rooms.length, 1)) * 100} className="h-2" />
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center justify-between">
                <span>Boss encounter</span>
                <Badge>{bossStage}</Badge>
              </div>
              <Progress value={(bossProgress / Math.max(bossTotal, 1)) * 100} className="h-2" />
              <p className="text-sm text-muted-foreground">{bossProgress}/{bossTotal} questions answered</p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-border p-3">
                <p className="text-sm text-muted-foreground">XP</p>
                <p className="font-semibold">{dungeon.rewards.xp}</p>
              </div>
              <div className="rounded-xl border border-border p-3">
                <p className="text-sm text-muted-foreground">Gold</p>
                <p className="font-semibold">{dungeon.rewards.gold}</p>
              </div>
              <div className="rounded-xl border border-border p-3">
                <p className="text-sm text-muted-foreground">Loot</p>
                <p className="font-semibold">{dungeon.rewards.itemIds.length}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="gold" onClick={() => completeDungeon('victory')}>
                <ShieldCheck className="h-4 w-4" /> Claim Victory
              </Button>
              <Button variant="outline" onClick={() => completeDungeon('defeat')}>
                <XCircle className="h-4 w-4" /> Accept Defeat
              </Button>
              <Button variant="secondary" onClick={startDungeon}>
                <ArrowRightCircle className="h-4 w-4" /> Regenerate
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Room Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {dungeon.rooms.length > 0 ? (
              dungeon.rooms.map((room, index) => (
                <motion.div key={room.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
                  <div className="rounded-2xl border border-border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{room.title}</p>
                        <p className="text-sm text-muted-foreground">{room.description}</p>
                      </div>
                      <Badge variant={room.completed ? 'gold' : 'secondary'}>{room.completed ? 'Completed' : 'Pending'}</Badge>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                      <span>{room.rewardXp} XP · {room.rewardGold} Gold</span>
                      {room.itemId && <span>Loot: {room.itemId}</span>}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No rooms have been generated yet. Regenerate the dungeon to begin.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
