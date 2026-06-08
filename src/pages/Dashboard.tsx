import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BookOpen, Flame, Trophy, Scroll, TrendingUp, Swords } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { XpBar } from '@/components/game/XpBar'
import { useGame } from '@/hooks/useGame'
import { ACHIEVEMENTS } from '@/data/achievements'
import { RANKS } from '@/types'

export function Dashboard() {
  const { state } = useGame()
  const { player, dailyQuests, learnedCardIds, unlockedAchievementIds } = state
  const rankInfo = RANKS.find((r) => r.rank === player.rank)
  const recentAchievements = unlockedAchievementIds
    .slice(-3)
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter(Boolean)
  const completedQuests = dailyQuests.filter((q) => q.completed).length

  const stats = [
    { label: 'Facts Learned', value: learnedCardIds.length, icon: BookOpen, color: 'text-purple-400' },
    { label: 'Daily Streak', value: player.streak, icon: Flame, color: 'text-orange-400' },
    { label: 'Achievements', value: unlockedAchievementIds.length, icon: Trophy, color: 'text-gold' },
    { label: 'Quests Done', value: `${completedQuests}/${dailyQuests.length}`, icon: Scroll, color: 'text-green-400' },
  ]

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-bold">
          Welcome back, <span className="text-gold text-glow-gold">{player.name}</span>
        </h1>
        <p className="text-muted-foreground mt-1">{player.title} · Level {player.level}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="hover:border-primary/30 transition-colors">
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`p-3 rounded-lg bg-muted ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-display">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glow-purple">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Level Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-4xl">{player.avatar}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge style={{ backgroundColor: `${rankInfo?.color}20`, color: rankInfo?.color, borderColor: `${rankInfo?.color}40` }}>
                    {player.rank}
                  </Badge>
                  <span className="text-gold text-sm">🪙 {player.gold} Gold</span>
                </div>
                <XpBar />
              </div>
            </div>
            <div className="grid grid-cols-5 gap-2 text-center text-xs">
              {Object.entries(player.stats).map(([key, val]) => (
                <div key={key} className="p-2 rounded-lg bg-muted/50">
                  <p className="font-bold text-primary">{val}</p>
                  <p className="text-muted-foreground capitalize">{key.slice(0, 4)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Scroll className="h-5 w-5 text-gold" />
              Today's Quests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {dailyQuests.slice(0, 4).map((q) => (
              <div key={q.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className={q.completed ? 'line-through text-muted-foreground' : ''}>{q.title}</span>
                  <span className="text-xs text-gold">+{q.xpReward}XP</span>
                </div>
                <Progress value={(q.progress / q.target) * 100} color={q.completed ? 'bg-success' : 'bg-primary'} className="h-1.5" />
              </div>
            ))}
            <Link to="/quests"><Button variant="outline" size="sm" className="w-full mt-2">View All Quests</Button></Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Recent Achievements</CardTitle></CardHeader>
          <CardContent>
            {recentAchievements.length > 0 ? (
              <div className="space-y-3">
                {recentAchievements.map((a) => a && (
                  <div key={a.id} className="flex items-center gap-3 p-2 rounded-lg bg-gold/5 border border-gold/20">
                    <span className="text-2xl">{a.icon}</span>
                    <div>
                      <p className="font-medium text-sm">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Start learning to unlock achievements!</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Link to="/feed"><Button className="w-full"><BookOpen className="h-4 w-4" />Learn Now</Button></Link>
            <Link to="/bosses"><Button variant="gold" className="w-full"><Swords className="h-4 w-4" />Boss Fight</Button></Link>
            <Link to="/skills"><Button variant="secondary" className="w-full">Skill Trees</Button></Link>
            <Link to="/stats"><Button variant="outline" className="w-full">Statistics</Button></Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
