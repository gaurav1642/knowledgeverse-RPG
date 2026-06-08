import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swords, Heart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Confetti } from '@/components/game/Confetti'
import { useGame } from '@/hooks/useGame'
import { BOSSES } from '@/data/bosses'
import type { Boss, BossQuestion } from '@/types'

export function BossBattles() {
  const { state, defeatBoss } = useGame()
  const [activeBoss, setActiveBoss] = useState<Boss | null>(null)
  const [bossHp, setBossHp] = useState(0)
  const [playerHp, setPlayerHp] = useState(100)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [battleLog, setBattleLog] = useState<string[]>([])
  const [battleOver, setBattleOver] = useState(false)
  const [victory, setVictory] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const startBattle = (boss: Boss) => {
    setActiveBoss(boss)
    setBossHp(boss.maxHp)
    setPlayerHp(100)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setBattleLog([`⚔️ Battle against ${boss.name} begins!`])
    setBattleOver(false)
    setVictory(false)
  }

  const currentQuestion: BossQuestion | undefined = activeBoss?.questions[questionIndex]

  const handleAnswer = (index: number) => {
    if (!activeBoss || !currentQuestion || selectedAnswer !== null) return
    setSelectedAnswer(index)
    const correct = index === currentQuestion.correctIndex

    setTimeout(() => {
      if (correct) {
        const damage = 25
        const newBossHp = Math.max(0, bossHp - damage)
        setBossHp(newBossHp)
        setBattleLog((prev) => [...prev, `✨ Correct! You deal ${damage} damage!`])

        if (newBossHp <= 0) {
          setBattleOver(true)
          setVictory(true)
          setShowConfetti(true)
          if (!state.defeatedBossIds.includes(activeBoss.id)) {
            defeatBoss(activeBoss.id, activeBoss.xpReward, activeBoss.goldReward, activeBoss.achievementId)
          }
          setTimeout(() => setShowConfetti(false), 3000)
        } else {
          setQuestionIndex((i) => i + 1)
          setSelectedAnswer(null)
        }
      } else {
        const damage = 20
        const newPlayerHp = Math.max(0, playerHp - damage)
        setPlayerHp(newPlayerHp)
        setBattleLog((prev) => [...prev, `💥 Wrong! ${activeBoss.name} deals ${damage} damage!`, `📖 ${currentQuestion.explanation}`])

        if (newPlayerHp <= 0) {
          setBattleOver(true)
          setVictory(false)
          setBattleLog((prev) => [...prev, '💀 You have been defeated... Try again!'])
        } else {
          setQuestionIndex((i) => i + 1)
          setSelectedAnswer(null)
        }
      }
    }, 1000)
  }

  const endBattle = () => {
    setActiveBoss(null)
    setBattleOver(false)
    setVictory(false)
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      <Confetti active={showConfetti} />
      <h1 className="font-display text-2xl font-bold flex items-center gap-2">
        <Swords className="h-6 w-6 text-red-400" />
        Boss Battles
      </h1>
      <p className="text-muted-foreground">Test your knowledge against powerful bosses. Answer correctly to deal damage!</p>

      <AnimatePresence mode="wait">
        {activeBoss && !battleOver ? (
          <motion.div key="battle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Card className="border-red-500/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-3xl">{activeBoss.icon}</span>
                    {activeBoss.name}
                  </CardTitle>
                  <Badge variant="outline">Q{questionIndex + 1}/{activeBoss.questions.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-red-400">{activeBoss.name}</span>
                      <span>{bossHp}/{activeBoss.maxHp}</span>
                    </div>
                    <Progress value={(bossHp / activeBoss.maxHp) * 100} color="bg-red-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-green-400 flex items-center gap-1"><Heart className="h-3 w-3" />You</span>
                      <span>{playerHp}/100</span>
                    </div>
                    <Progress value={playerHp} color="bg-green-500" />
                  </div>
                </div>

                {currentQuestion && (
                  <div className="space-y-3">
                    <h3 className="font-semibold text-lg">{currentQuestion.question}</h3>
                    {currentQuestion.options.map((opt, i) => (
                      <motion.div key={i} whileTap={{ scale: 0.98 }}>
                        <Button
                          variant={selectedAnswer === i ? (i === currentQuestion.correctIndex ? 'default' : 'destructive') : 'outline'}
                          className="w-full justify-start h-auto py-3"
                          onClick={() => handleAnswer(i)}
                          disabled={selectedAnswer !== null}
                        >
                          {opt}
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                )}

                <div className="max-h-32 overflow-y-auto space-y-1 text-xs text-muted-foreground border-t border-border pt-3">
                  {battleLog.map((log, i) => <p key={i}>{log}</p>)}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ) : activeBoss && battleOver ? (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className={victory ? 'border-gold/50 glow-gold' : 'border-red-500/30'}>
              <CardContent className="p-8 text-center space-y-4">
                <span className="text-6xl">{victory ? '🏆' : '💀'}</span>
                <h2 className="font-display text-2xl font-bold">{victory ? 'VICTORY!' : 'DEFEATED'}</h2>
                {victory && (
                  <div className="flex gap-2 justify-center">
                    <Badge variant="gold">+{activeBoss.xpReward} XP</Badge>
                    <Badge variant="secondary">+{activeBoss.goldReward} 🪙</Badge>
                  </div>
                )}
                <Button onClick={endBattle}>{victory ? 'Continue' : 'Try Again'}</Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BOSSES.map((boss) => {
              const defeated = state.defeatedBossIds.includes(boss.id)
              return (
                <Card key={boss.id} className={`${defeated ? 'border-success/30' : 'hover:border-primary/30'} transition-colors`}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <span className="text-4xl">{boss.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-bold">{boss.name}</h3>
                          {defeated && <Badge variant="success">Defeated</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground">{boss.title}</p>
                        <p className="text-sm text-muted-foreground mt-2">{boss.description}</p>
                        <div className="flex gap-2 mt-3">
                          <Badge variant="secondary">{boss.category}</Badge>
                          <Badge variant="gold">+{boss.xpReward} XP</Badge>
                        </div>
                        <Button className="mt-4 w-full" variant={defeated ? 'outline' : 'gold'} onClick={() => startBattle(boss)}>
                          <Swords className="h-4 w-4" />
                          {defeated ? 'Fight Again' : 'Challenge Boss'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
