import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, BookOpen, Scroll, Trophy, User, GitBranch,
  Swords, BarChart3, Settings, Flame, Box, Layers, Sparkles, Gift, Heart, CalendarDays, Cpu, Star,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { useGame } from '@/hooks/useGame'
import { XpBar } from '@/components/game/XpBar'
import { RANKS } from '@/types'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/feed', icon: BookOpen, label: 'Knowledge Feed' },
  { to: '/quests', icon: Scroll, label: 'Quests' },
  { to: '/achievements', icon: Trophy, label: 'Achievements' },
  { to: '/profile', icon: User, label: 'Character' },
  { to: '/skills', icon: GitBranch, label: 'Skill Trees' },
  { to: '/bosses', icon: Swords, label: 'Boss Battles' },
  { to: '/dungeons', icon: Box, label: 'Dungeons' },
  { to: '/inventory', icon: Layers, label: 'Inventory' },
  { to: '/collection', icon: Sparkles, label: 'Collection' },
  { to: '/spin-wheel', icon: Gift, label: 'Spin Wheel' },
  { to: '/chests', icon: Gift, label: 'Chests' },
  { to: '/pets', icon: Heart, label: 'Pets' },
  { to: '/real-life-quests', icon: CalendarDays, label: 'Real Life' },
  { to: '/seasons', icon: Sparkles, label: 'Seasons' },
  { to: '/ai', icon: Cpu, label: 'AI Dashboard' },
  { to: '/ai/mastery', icon: Star, label: 'AI Mastery' },
  { to: '/stats', icon: BarChart3, label: 'Statistics' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const { state } = useGame()
  const { player } = state
  const rankInfo = RANKS.find((r) => r.rank === player.rank)

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card/50 backdrop-blur-sm h-screen sticky top-0">
      <div className="p-6 border-b border-border">
        <h1 className="font-display text-xl font-bold text-glow-purple">
          KnowledgeVerse
        </h1>
        <p className="text-xs text-muted-foreground mt-1">RPG Learning System</p>
      </div>

      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">{player.avatar}</span>
          <div className="min-w-0">
            <p className="font-semibold truncate">{player.name}</p>
            <p className="text-xs" style={{ color: rankInfo?.color }}>{player.rank}</p>
          </div>
        </div>
        <XpBar compact />
        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Flame className="h-3 w-3 text-orange-500" />{player.streak}</span>
          <span className="text-gold">🪙 {player.gold}</span>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all',
                isActive
                  ? 'bg-primary/20 text-primary font-medium glow-purple'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )
            }
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
