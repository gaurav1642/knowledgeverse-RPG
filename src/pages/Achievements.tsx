import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Lock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useGame } from '@/hooks/useGame'
import { ACHIEVEMENTS } from '@/data/achievements'

const categories = ['all', 'learning', 'streak', 'level', 'quiz', 'category', 'boss', 'special'] as const

export function Achievements() {
  const { state } = useGame()
  const [filter, setFilter] = useState<typeof categories[number]>('all')
  const unlocked = state.unlockedAchievementIds

  const filtered = filter === 'all' ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === filter)

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold flex items-center gap-2">
          <Trophy className="h-6 w-6 text-gold" />
          Achievements
        </h1>
        <p className="text-muted-foreground mt-1">
          {unlocked.length}/{ACHIEVEMENTS.length} unlocked
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map((cat) => (
          <Button key={cat} size="sm" variant={filter === cat ? 'default' : 'outline'} onClick={() => setFilter(cat)}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ach, i) => {
          const isUnlocked = unlocked.includes(ach.id)
          return (
            <motion.div key={ach.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.03 }}>
              <Card className={`transition-all ${isUnlocked ? 'border-gold/30 glow-gold' : 'opacity-60'}`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className={`text-3xl ${!isUnlocked ? 'grayscale' : ''}`}>
                      {isUnlocked ? ach.icon : '🔒'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-sm truncate">{ach.name}</h3>
                        {isUnlocked && <Badge variant="gold" className="text-[10px]">Unlocked</Badge>}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{ach.description}</p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="secondary" className="text-[10px]">+{ach.xpReward} XP</Badge>
                        {ach.goldReward > 0 && <Badge variant="gold" className="text-[10px]">+{ach.goldReward} 🪙</Badge>}
                      </div>
                    </div>
                    {!isUnlocked && <Lock className="h-4 w-4 text-muted-foreground shrink-0" />}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
