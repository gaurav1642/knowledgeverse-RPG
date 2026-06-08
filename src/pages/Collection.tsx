import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useGame } from '@/hooks/useGame'
import collectibleCards from '@/data/collectible-cards.json'
import type { CollectionCard } from '@/types'

export function Collection() {
  const { state, unlockCollectionCard } = useGame()
  const unlocked = new Set(state.unlockedCollectionIds)
  const cards = collectibleCards as CollectionCard[]

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Collection</h1>
        <p className="text-muted-foreground">Track collectible cards, completed sets, and rare achievements.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="gold">{unlocked.size}/{cards.length} unlocked</Badge>
        <span className="text-sm text-muted-foreground">Collect more historical cards to unlock bonuses.</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map((card, index) => {
          const isUnlocked = unlocked.has(card.id)
          return (
            <motion.div key={card.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }}>
              <Card className={`transition-all ${isUnlocked ? 'glow-gold border-gold/30' : 'opacity-80'}`}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{card.name}</p>
                      <p className="text-xs text-muted-foreground">{card.category}</p>
                    </div>
                    <Badge>{isUnlocked ? 'Collected' : 'Locked'}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{card.biography}</p>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>{card.knowledgeBonus}</p>
                    <p>{card.achievements.length} associated achievements</p>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-3xl">{card.portrait}</span>
                    <Button
                      size="sm"
                      variant={isUnlocked ? 'secondary' : 'default'}
                      onClick={() => !isUnlocked && unlockCollectionCard(card.id)}
                      disabled={isUnlocked}
                    >
                      <Star className="h-4 w-4" /> {isUnlocked ? 'Owned' : 'Unlock'}
                    </Button>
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
