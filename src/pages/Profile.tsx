import { useState } from 'react'
import { User, Edit2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { XpBar } from '@/components/game/XpBar'
import { useGame } from '@/hooks/useGame'
import { RANKS, TITLES } from '@/types'

const avatars = ['⚔️', '🧙', '🏹', '🛡️', '👑', '🐉', '⭐', '🔮', '📚', '🎯']

export function Profile() {
  const { state, updatePlayer } = useGame()
  const { player } = state
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(player.name)
  const rankInfo = RANKS.find((r) => r.rank === player.rank)
  const nextRank = RANKS.find((r) => r.minLevel > player.level)
  const nextTitle = TITLES.find((t) => t.minLevel > player.level)

  const saveProfile = () => {
    updatePlayer({ name: name.trim() || 'Hunter' })
    setEditing(false)
  }

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="font-display text-2xl font-bold flex items-center gap-2">
        <User className="h-6 w-6 text-primary" />
        Character Profile
      </h1>

      <Card className="glow-purple overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-purple-900/50 via-purple-700/30 to-gold/20" />
        <CardContent className="p-6 -mt-12">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4">
            <div className="text-6xl bg-card rounded-2xl p-4 border border-border shadow-lg">{player.avatar}</div>
            <div className="flex-1 text-center sm:text-left">
              {editing ? (
                <div className="flex gap-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-input border border-border rounded-lg px-3 py-1 text-lg font-bold"
                  />
                  <Button size="sm" onClick={saveProfile}>Save</Button>
                </div>
              ) : (
                <h2 className="font-display text-2xl font-bold flex items-center gap-2 justify-center sm:justify-start">
                  {player.name}
                  <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setEditing(true)}>
                    <Edit2 className="h-3 w-3" />
                  </Button>
                </h2>
              )}
              <p className="text-gold text-sm mt-1">{player.title}</p>
              <Badge className="mt-2" style={{ backgroundColor: `${rankInfo?.color}20`, color: rankInfo?.color }}>
                {player.rank}
              </Badge>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-primary">Lv.{player.level}</p>
              <p className="text-xs text-muted-foreground">Skill Points: {player.skillPoints}</p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            <XpBar />
          </div>

          <div className="flex gap-2 mt-4 flex-wrap justify-center">
            {avatars.map((a) => (
              <button
                key={a}
                onClick={() => updatePlayer({ avatar: a })}
                className={`text-2xl p-2 rounded-lg border transition-all ${player.avatar === a ? 'border-primary bg-primary/20' : 'border-border hover:border-primary/50'}`}
              >
                {a}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader><CardTitle>Stats</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(player.stats).map(([key, val]) => (
              <div key={key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="capitalize">{key}</span>
                  <span className="font-bold text-primary">{val}</span>
                </div>
                <Progress value={Math.min(100, val)} color="bg-primary" className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Progression</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Current Rank</p>
              <p className="font-display font-bold" style={{ color: rankInfo?.color }}>{player.rank}</p>
              {nextRank && <p className="text-xs text-muted-foreground mt-1">Next: {nextRank.rank} at Level {nextRank.minLevel}</p>}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Title</p>
              <p className="font-display font-bold text-gold">{player.title}</p>
              {nextTitle && <p className="text-xs text-muted-foreground mt-1">Next: {nextTitle.title} at Level {nextTitle.minLevel}</p>}
            </div>
            <div className="flex gap-4 text-sm">
              <div><span className="text-muted-foreground">Gold:</span> <span className="text-gold font-bold">🪙 {player.gold}</span></div>
              <div><span className="text-muted-foreground">Streak:</span> <span className="text-orange-400 font-bold">🔥 {player.streak}</span></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
