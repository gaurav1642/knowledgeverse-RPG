import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'

export function Inventory() {
  const { state } = useGame()
  const { inventory, recentLoot } = state

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Inventory</h1>
        <p className="text-muted-foreground">View collected items, equipment, and rewards from your journey.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="glow-purple">
          <CardHeader>
            <CardTitle>Totals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Total items</span>
              <Badge>{inventory.length}</Badge>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Recent loot</span>
              <Badge>{recentLoot.length}</Badge>
            </div>
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Favorite items</span>
              <Badge>{inventory.filter((item) => item.favorite).length}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inventory Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {inventory.length > 0 ? (
              inventory.map((item, index) => (
                <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }}>
                  <div className="rounded-2xl border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{item.icon} {item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <Badge>{item.rarity}</Badge>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
                      <span>Acquired {item.acquiredDate}</span>
                      <span>{item.source}</span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">Your inventory is empty. Earn rewards from dungeons, quests, and the spin wheel.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Finds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentLoot.length > 0 ? (
              recentLoot.map((item) => (
                <div key={item.id} className="rounded-2xl border border-border p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold">{item.icon} {item.name}</p>
                    <Badge>{item.rarity}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.source}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No recent loot yet. Open chests or finish a dungeon to add new items.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
