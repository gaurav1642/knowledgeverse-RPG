import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useGame } from '@/hooks/useGame'

export function Seasons() {
  const { state } = useGame()
  const current = state.seasonState.seasons.find((season) => season.id === state.seasonState.currentSeasonId)
  const archived = state.seasonState.seasons.filter((season) => season.archived)

  if (!current) {
    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        <h1 className="font-display text-2xl font-bold">Seasons</h1>
        <p className="text-muted-foreground mt-2">No active season is available yet.</p>
      </div>
    )
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl md:text-3xl font-bold">Seasons</h1>
        <p className="text-muted-foreground">View the current season, rewards, and time-limited events.</p>
      </div>

      <Card className="glow-gold">
        <CardHeader>
          <CardTitle>Current Season</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <p className="text-xl font-semibold">{current.title}</p>
              <p className="text-sm text-muted-foreground">{current.startDate} — {current.endDate}</p>
            </div>
            <Badge>{archived.length} previous seasons</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
            <div className="rounded-2xl border border-border p-4">
              <p className="font-semibold">XP Earned</p>
              <p>{current.xpEarned}</p>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <p className="font-semibold">Gold Earned</p>
              <p>{current.goldEarned}</p>
            </div>
            <div className="rounded-2xl border border-border p-4">
              <p className="font-semibold">Achievements</p>
              <p>{current.achievementsUnlocked.length}</p>
            </div>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-3">Leaderboard</p>
            <div className="space-y-3">
              {current.leaderboard.map((entry) => (
                <div key={entry.name} className="flex items-center justify-between rounded-2xl border border-border p-4">
                  <p>{entry.name}</p>
                  <Badge>{entry.score} pts</Badge>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
