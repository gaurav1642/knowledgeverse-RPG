import { motion } from 'framer-motion'
import { GitBranch, Lock, Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'
import { SKILL_TREES } from '@/data/skillTrees'

export function SkillTrees() {
  const { state, unlockSkillNode } = useGame()
  const { player, unlockedSkillNodeIds } = state

  const handleUnlock = (nodeId: string) => {
    unlockSkillNode(nodeId)
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <GitBranch className="h-6 w-6 text-primary" />
            Skill Trees
          </h1>
          <p className="text-muted-foreground mt-1">Spend skill points earned from leveling up</p>
        </div>
        <Badge variant="gold" className="text-base px-4 py-2">
          {player.skillPoints} Skill Points
        </Badge>
      </div>

      <div className="space-y-8">
        {SKILL_TREES.map((tree) => (
          <Card key={tree.id} className="overflow-hidden">
            <CardHeader className="border-b border-border" style={{ background: `linear-gradient(135deg, ${tree.color}15, transparent)` }}>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{tree.icon}</span>
                <div>
                  <CardTitle>{tree.name}</CardTitle>
                  <CardDescription>{tree.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {[1, 2, 3, 4].map((tier) => {
                  const tierNodes = tree.nodes.filter((n) => n.tier === tier)
                  if (tierNodes.length === 0) return null
                  return (
                    <div key={tier}>
                      <p className="text-xs text-muted-foreground mb-3 font-display">TIER {tier}</p>
                      <div className="flex flex-wrap gap-3 justify-center">
                        {tierNodes.map((node) => {
                          const unlocked = unlockedSkillNodeIds.includes(node.id)
                          const prereqsMet = node.prerequisiteIds.every((id) => unlockedSkillNodeIds.includes(id))
                          const canUnlock = !unlocked && prereqsMet && player.skillPoints >= node.cost

                          return (
                            <motion.div key={node.id} whileHover={{ scale: 1.05 }} className="relative">
                              <button
                                onClick={() => canUnlock && handleUnlock(node.id)}
                                disabled={!canUnlock}
                                className={`w-36 p-4 rounded-xl border text-center transition-all ${
                                  unlocked
                                    ? 'border-success/50 bg-success/10 glow-purple'
                                    : canUnlock
                                    ? 'border-primary/50 bg-primary/10 hover:glow-purple cursor-pointer'
                                    : 'border-border bg-muted/30 opacity-60 cursor-not-allowed'
                                }`}
                              >
                                <span className="text-2xl block mb-2">{node.icon}</span>
                                <p className="font-semibold text-xs">{node.name}</p>
                                <p className="text-[10px] text-muted-foreground mt-1">{node.description}</p>
                                <Badge variant="secondary" className="mt-2 text-[10px]">{node.cost} SP</Badge>
                                {unlocked && <Check className="h-4 w-4 text-success mx-auto mt-1" />}
                                {!unlocked && !prereqsMet && <Lock className="h-3 w-3 text-muted-foreground mx-auto mt-1" />}
                              </button>
                            </motion.div>
                          )
                        })}
                      </div>
                      {tier < 4 && <div className="w-px h-6 bg-border mx-auto mt-3" />}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
