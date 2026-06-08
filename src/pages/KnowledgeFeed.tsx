import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Bookmark, CheckCircle, ChevronRight, Filter } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'
import knowledgeCards from '@/data/knowledge-cards.json'
import type { Category, KnowledgeCard } from '@/types'
import { CATEGORIES } from '@/types'

const cards = knowledgeCards as KnowledgeCard[]

const difficultyColors = {
  easy: 'success' as const,
  medium: 'gold' as const,
  hard: 'default' as const,
}

export function KnowledgeFeed() {
  const { state, learnCard, saveCard, likeCard, setFeedIndex, shouldShowQuiz, answerQuiz, resetQuizCounter } = useGame()
  const [category, setCategory] = useState<Category | 'all'>('all')
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null)
  const [quizResult, setQuizResult] = useState<boolean | null>(null)

  const filteredCards = useMemo(() => {
    const unlearned = cards.filter((c) => !state.learnedCardIds.includes(c.id))
    if (category === 'all') return unlearned.length > 0 ? unlearned : cards
    const catFiltered = cards.filter((c) => c.category === category)
    const catUnlearned = catFiltered.filter((c) => !state.learnedCardIds.includes(c.id))
    return catUnlearned.length > 0 ? catUnlearned : catFiltered
  }, [category, state.learnedCardIds])

  const currentIndex = state.feedIndex % filteredCards.length
  const currentCard = filteredCards[currentIndex]

  const nextCard = useCallback(() => {
    setFeedIndex((currentIndex + 1) % filteredCards.length)
  }, [currentIndex, filteredCards.length, setFeedIndex])

  const handleLearn = () => {
    if (!currentCard || state.learnedCardIds.includes(currentCard.id)) return
    learnCard(currentCard.id, currentCard.category, currentCard.xpReward)
    if (shouldShowQuiz() && currentCard.quiz) {
      setShowQuiz(true)
      setQuizAnswer(null)
      setQuizResult(null)
    } else {
      setTimeout(nextCard, 300)
    }
  }

  const handleQuizAnswer = (index: number) => {
    if (!currentCard?.quiz || quizAnswer !== null) return
    setQuizAnswer(index)
    const correct = answerQuiz(currentCard.quiz, index)
    setQuizResult(correct)
    setTimeout(() => {
      setShowQuiz(false)
      resetQuizCounter()
      nextCard()
    }, 2000)
  }

  if (!currentCard) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Knowledge Feed</h1>
        <Badge variant="secondary">{state.learnedCardIds.length}/{cards.length} learned</Badge>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <Button size="sm" variant={category === 'all' ? 'default' : 'outline'} onClick={() => { setCategory('all'); setFeedIndex(0) }}>
          <Filter className="h-3 w-3" /> All
        </Button>
        {CATEGORIES.map((cat) => (
          <Button key={cat} size="sm" variant={category === cat ? 'default' : 'outline'} onClick={() => { setCategory(cat); setFeedIndex(0) }}>
            {cat}
          </Button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {showQuiz && currentCard.quiz ? (
          <motion.div key="quiz" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <Card className="glow-purple border-primary/30">
              <CardContent className="p-6 space-y-4">
                <Badge>Quiz Time!</Badge>
                <h2 className="font-display text-lg font-semibold">{currentCard.quiz.question}</h2>
                <div className="space-y-2">
                  {currentCard.quiz.options.map((opt, i) => (
                    <Button
                      key={i}
                      variant={quizAnswer === i ? (quizResult ? 'default' : 'destructive') : 'outline'}
                      className="w-full justify-start text-left h-auto py-3"
                      onClick={() => handleQuizAnswer(i)}
                      disabled={quizAnswer !== null}
                    >
                      {opt}
                    </Button>
                  ))}
                </div>
                {quizAnswer !== null && !quizResult && (
                  <p className="text-sm text-muted-foreground p-3 rounded-lg bg-muted">{currentCard.quiz.explanation}</p>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key={currentCard.id} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <Card className="min-h-[400px] flex flex-col glow-purple">
              <CardContent className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary">{currentCard.category}</Badge>
                  <Badge variant={difficultyColors[currentCard.difficulty]}>{currentCard.difficulty}</Badge>
                  <Badge variant="gold">+{currentCard.xpReward} XP</Badge>
                </div>
                <h2 className="font-display text-xl font-bold mb-4">{currentCard.title}</h2>
                <p className="text-muted-foreground leading-relaxed flex-1">{currentCard.fact}</p>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                  <div className="flex gap-2">
                    <Button
                      size="icon"
                      variant={state.likedCardIds.includes(currentCard.id) ? 'default' : 'ghost'}
                      onClick={() => likeCard(currentCard.id)}
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant={state.savedCardIds.includes(currentCard.id) ? 'gold' : 'ghost'}
                      onClick={() => saveCard(currentCard.id)}
                    >
                      <Bookmark className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={nextCard}>
                      Skip <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="gold"
                      onClick={handleLearn}
                      disabled={state.learnedCardIds.includes(currentCard.id)}
                    >
                      <CheckCircle className="h-4 w-4" />
                      {state.learnedCardIds.includes(currentCard.id) ? 'Learned' : 'Mark Learned'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
