'use client'

import { GraduationCap, Sparkles } from 'lucide-react'
import { useAva } from './ava-provider'
import { cn } from '@/lib/utils'

export function RoleSwitcher({ className }: { className?: string }) {
  const { role, setRole } = useAva()

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-muted p-1 shadow-inner',
        className,
      )}
      role="group"
      aria-label="Cambiar vista de rol"
    >
      <button
        type="button"
        onClick={() => setRole('teacher')}
        aria-pressed={role === 'teacher'}
        className={cn(
          'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all',
          role === 'teacher'
            ? 'bg-lavender text-lavender-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        <Sparkles className="size-3.5" />
        <span className="hidden sm:inline">Docente</span>
      </button>
      <button
        type="button"
        onClick={() => setRole('student')}
        aria-pressed={role === 'student'}
        className={cn(
          'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all',
          role === 'student'
            ? 'bg-mint text-mint-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground',
        )}
      >
        <GraduationCap className="size-3.5" />
        <span className="hidden sm:inline">Estudiante</span>
      </button>
    </div>
  )
}
