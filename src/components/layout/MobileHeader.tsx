import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, GitBranch, Swords, BarChart3, Settings, ShieldCheck, Layers, Box, Gift, Archive, Heart, CalendarDays, Sparkles, Cpu, Star } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useGame } from '@/hooks/useGame'

const extraLinks = [
  { to: '/skills', icon: GitBranch, label: 'Skill Trees' },
  { to: '/bosses', icon: Swords, label: 'Boss Battles' },
  { to: '/dungeons', icon: ShieldCheck, label: 'Dungeons' },
  { to: '/inventory', icon: Box, label: 'Inventory' },
  { to: '/collection', icon: Layers, label: 'Collection' },
  { to: '/spin-wheel', icon: Gift, label: 'Spin Wheel' },
  { to: '/chests', icon: Archive, label: 'Chests' },
  { to: '/pets', icon: Heart, label: 'Pets' },
  { to: '/real-life-quests', icon: CalendarDays, label: 'Real Life Quests' },
  { to: '/seasons', icon: Sparkles, label: 'Seasons' },
  { to: '/ai', icon: Cpu, label: 'AI Dashboard' },
  { to: '/ai/mastery', icon: Star, label: 'AI Mastery' },
  { to: '/stats', icon: BarChart3, label: 'Statistics' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export function MobileHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { state } = useGame()

  return (
    <header className="lg:hidden sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="font-display text-sm font-bold text-glow-purple">KnowledgeVerse</p>
          <p className="text-[10px] text-muted-foreground">Lv.{state.player.level} · 🔥{state.player.streak}</p>
        </div>
        <button onClick={() => setOpen(!open)} className="p-2 rounded-lg hover:bg-accent">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="max-h-[calc(100vh-12rem)] overflow-y-auto px-4 pb-3 space-y-1 border-t border-border pt-2">
          {extraLinks.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm',
                location.pathname === to ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-accent'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
