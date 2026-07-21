'use client'

import { CalendarHeart, House, ListChecks, Sparkles } from 'lucide-react'
import { useAva, type Tab } from './ava-provider'
import { cn } from '@/lib/utils'

const items: {
  id: Tab
  label: string
  icon: typeof House
  color: string
}[] = [
  { id: 'inicio', label: 'Inicio', icon: House, color: 'bg-mint text-mint-foreground' },
  {
    id: 'actividades',
    label: 'Actividades',
    icon: Sparkles,
    color: 'bg-pink text-pink-foreground',
  },
  {
    id: 'pendientes',
    label: 'Pendientes',
    icon: ListChecks,
    color: 'bg-butter text-butter-foreground',
  },
  {
    id: 'calendario',
    label: 'Calendario',
    icon: CalendarHeart,
    color: 'bg-lavender text-lavender-foreground',
  },
]

export function BottomNav() {
  const { tab, setTab, setView } = useAva()

  return (
    <nav
      aria-label="Navegación principal"
      className="sticky bottom-0 z-30 mx-auto w-full max-w-5xl px-3 pb-3 sm:px-6 sm:pb-5"
    >
      <div className="flex items-center justify-around gap-1 rounded-[2rem] border border-border/70 bg-card/90 p-2 shadow-[0_-8px_30px_-12px_rgba(120,90,70,0.35)] backdrop-blur-md">
        {items.map(({ id, label, icon: Icon, color }) => {
          const active = tab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id)
                setView('dashboard')
              }}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 rounded-3xl px-2 py-2 transition-all',
                active ? 'scale-105' : 'opacity-70 hover:opacity-100',
              )}
            >
              <span
                className={cn(
                  'grid size-11 place-items-center rounded-2xl transition-colors',
                  active ? color : 'bg-muted text-muted-foreground',
                )}
              >
                <Icon className="size-5" />
              </span>
              <span
                className={cn(
                  'text-[11px] font-bold',
                  active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
