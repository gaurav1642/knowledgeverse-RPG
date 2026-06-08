import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'
import type { ChestType } from '@/types'

const chestTypes: ChestType[] = ['Wooden Chest', 'Silver Chest', 'Golden Chest', 'Mythic Chest']

export function Chests() {
  const { state, openChest } = useGame()

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Chests</h1>
        <p className="text-muted-foreground">Open chests to discover gear, consumables, and rare loot.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glow-gold">
          <CardHeader>
            <CardTitle>Chest Vault</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {chestTypes.map((type) => (
              <div key={type} className="flex items-center justify-between gap-3 rounded-2xl border border-border p-4">
                <div>
                  <p className="font-semibold">{type}</p>
                  <p className="text-sm text-muted-foreground">Unlock rewards by opening this chest.</p>
                </div>
                <Button size="sm" onClick={() => openChest(type)}>
                  Open
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {state.chestHistory.length > 0 ? (
              state.chestHistory.slice(0, 6).map((entry, index) => (
                <motion.div key={entry.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }}>
                  <div className="rounded-2xl border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{entry.type}</p>
                        <p className="text-sm text-muted-foreground">Opened {entry.openedDate}</p>
                      </div>
                      <Badge>{entry.rewards.itemIds.length} items</Badge>
                    </div>
                    <div className="mt-3 text-sm text-muted-foreground">
                      <p>XP: {entry.rewards.xp} · Gold: {entry.rewards.gold}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="rounded-2xl border border-border p-4 text-sm text-muted-foreground">
                Open a chest to start building your treasure history.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
