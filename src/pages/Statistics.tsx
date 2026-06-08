import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Target, Flame } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'
import knowledgeCards from '@/data/knowledge-cards.json'
import { CATEGORIES } from '@/types'
import type { Category, KnowledgeCard } from '@/types'

const cards = knowledgeCards as KnowledgeCard[]

export function Statistics() {
  const { state } = useGame()
  const { player, learnedCardIds, quizStats, unlockedAchievementIds, categoryLearnCounts, totalXpEarned } = state
  const accuracy = quizStats.totalAnswers > 0
    ? Math.round((quizStats.correctAnswers / quizStats.totalAnswers) * 100)
    : 0

  const categoryMastery = CATEGORIES.map((cat) => {
    const total = cards.filter((c) => c.category === cat).length
    const learned = categoryLearnCounts[cat as Category]
    return { category: cat, learned, total, pct: total > 0 ? (learned / total) * 100 : 0 }
  }).sort((a, b) => b.pct - a.pct)

  const overview = [
    { label: 'Total XP Earned', value: totalXpEarned.toLocaleString(), icon: TrendingUp, color: 'text-purple-400' },
    { label: 'Facts Learned', value: `${learnedCardIds.length}/${cards.length}`, icon: BarChart3, color: 'text-blue-400' },
    { label: 'Quiz Accuracy', value: `${accuracy}%`, icon: Target, color: 'text-green-400' },
    { label: 'Longest Streak', value: player.longestStreak, icon: Flame, color: 'text-orange-400' },
  ]

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2">
        <BarChart3 className="h-6 w-6 text-primary" />
        Statistics
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {overview.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card>
              <CardContent className="p-4 text-center">
                <s.icon className={`h-5 w-5 mx-auto mb-2 ${s.color}`} />
                <p className="text-xl font-bold font-display">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Quiz Performance</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div><p className="text-2xl font-bold">{quizStats.totalQuizzes}</p><p className="text-xs text-muted-foreground">Quizzes</p></div>
              <div><p className="text-2xl font-bold text-success">{quizStats.correctAnswers}</p><p className="text-xs text-muted-foreground">Correct</p></div>
              <div><p className="text-2xl font-bold">{quizStats.totalAnswers}</p><p className="text-xs text-muted-foreground">Total Answers</p></div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1"><span>Accuracy</span><span>{accuracy}%</span></div>
              <Progress value={accuracy} color="bg-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Achievements & Streaks</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">Achievements Unlocked</span>
              <Badge variant="gold">{unlockedAchievementIds.length}/55</Badge>
            </div>
            <Progress value={(unlockedAchievementIds.length / 55) * 100} color="bg-gold" />
            <div className="grid grid-cols-2 gap-4 text-center pt-2">
              <div><p className="text-2xl font-bold text-orange-400">🔥 {player.streak}</p><p className="text-xs text-muted-foreground">Current Streak</p></div>
              <div><p className="text-2xl font-bold">🔥 {player.longestStreak}</p><p className="text-xs text-muted-foreground">Longest Streak</p></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Category Mastery</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {categoryMastery.map((cat) => (
            <div key={cat.category}>
              <div className="flex justify-between text-sm mb-1">
                <span>{cat.category}</span>
                <span className="text-muted-foreground">{cat.learned}/{cat.total} ({Math.round(cat.pct)}%)</span>
              </div>
              <Progress value={cat.pct} color="bg-primary" className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
