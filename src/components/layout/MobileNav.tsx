import { NavLink } from 'react-router-dom'
import { LayoutDashboard, BookOpen, Scroll, Trophy, User } from 'lucide-react'
import { cn } from '@/utils/cn'

const items = [
  { to: '/', icon: LayoutDashboard, label: 'Home' },
  { to: '/feed', icon: BookOpen, label: 'Feed' },
  { to: '/quests', icon: Scroll, label: 'Quests' },
  { to: '/achievements', icon: Trophy, label: 'Awards' },
  { to: '/profile', icon: User, label: 'Profile' },
]

export function MobileNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-md">
      <div className="flex items-center justify-around py-2">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 px-3 py-1.5 text-xs transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
