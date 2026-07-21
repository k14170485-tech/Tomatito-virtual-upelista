'use client'

import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  Circle,
  Palette,
  Plus,
  Sparkles,
} from 'lucide-react'
import { useAva } from './ava-provider'
import { EditableText } from './editable-text'
import { VideoPlaceholder } from './video-placeholder'
import { cn } from '@/lib/utils'

export function DashboardView() {
  const { tab } = useAva()

  if (tab === 'actividades') return <ActividadesPanel />
  if (tab === 'pendientes') return <PendientesPanel />
  if (tab === 'calendario') return <CalendarioPanel />
  return <InicioPanel />
}

/* ---------------- Inicio ---------------- */
function InicioPanel() {
  const { content, updateContent, setView, isTeacher, activeSubject } = useAva()

  return (
    <div className="flex flex-col gap-7">
      {/* Welcome header */}
      <div className="relative text-center">
        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-butter/60 px-4 py-1.5 text-xs font-bold text-butter-foreground">
          <Sparkles className="size-3.5" />
          {activeSubject ? activeSubject.name : 'Tu aula favorita'}
        </span>
        <div className="flex items-center justify-center">
          <EditableText
            as="h1"
            value={content.welcomeTitle}
            onSave={(v) => updateContent({ welcomeTitle: v })}
            label="el título de bienvenida"
            className="font-heading text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl"
          />
        </div>
        <div className="mx-auto mt-3 flex max-w-xl items-start justify-center">
          <EditableText
            as="p"
            multiline
            value={content.welcomeSubtitle}
            onSave={(v) => updateContent({ welcomeSubtitle: v })}
            label="el subtítulo de bienvenida"
            className="text-pretty text-sm font-medium leading-relaxed text-muted-foreground sm:text-base"
          />
        </div>
      </div>

      {/* Intro video */}
      <div>
        <VideoPlaceholder
          poster="/intro-video.png"
          title={content.introVideoTitle}
        />
      </div>

      {/* Module button card */}
      <button
        type="button"
        onClick={() => setView('module')}
        className="group relative flex items-center gap-4 overflow-hidden rounded-[2rem] border-2 border-mint/50 bg-mint/40 p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-6"
      >
        <span className="grid size-16 shrink-0 place-items-center rounded-3xl bg-card text-2xl shadow-sm">
          <span className="font-heading font-bold text-mint-foreground">1</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-heading text-2xl font-bold text-foreground">
            {content.moduleLabel}
          </p>
          <p className="truncate text-sm font-medium text-muted-foreground">
            {content.moduleSubtitle}
          </p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-card px-3 py-2 text-xs font-bold text-mint-foreground shadow-sm transition-transform group-hover:translate-x-1">
          Entrar
          <ArrowRight className="size-4" />
        </span>
        {isTeacher && (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-butter px-2.5 py-1 text-[10px] font-bold text-butter-foreground">
            <Palette className="size-3" />
            Editable
          </span>
        )}
      </button>

      {isTeacher && (
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-[2rem] border-2 border-dashed border-lavender/70 bg-lavender/20 p-4 text-sm font-bold text-lavender-foreground transition-colors hover:bg-lavender/30"
        >
          <Plus className="size-4" />
          Agregar nuevo módulo
        </button>
      )}
    </div>
  )
}

/* ---------------- Actividades ---------------- */
function ActividadesPanel() {
  const activities = [
    { title: 'Ensayo: Mi primer tema', due: 'Entrega: 24 jun', color: 'bg-mint/40', done: false },
    { title: 'Cuestionario módulo 1', due: 'Entrega: 26 jun', color: 'bg-pink/40', done: false },
    { title: 'Proyecto creativo', due: 'Entrega: 30 jun', color: 'bg-lavender/40', done: true },
  ]
  return (
    <PanelShell
      title="Actividades"
      subtitle="Tus tareas y entregas, una a la vez."
      icon={<Sparkles className="size-5" />}
      accent="bg-pink/40 text-pink-foreground"
    >
      <div className="grid gap-3">
        {activities.map((a) => (
          <div
            key={a.title}
            className={cn(
              'flex items-center gap-4 rounded-3xl p-4 shadow-sm',
              a.color,
            )}
          >
            {a.done ? (
              <CheckCircle2 className="size-6 shrink-0 text-mint-foreground" />
            ) : (
              <Circle className="size-6 shrink-0 text-muted-foreground" />
            )}
            <div className="flex-1">
              <p className="font-heading text-base font-bold text-foreground">
                {a.title}
              </p>
              <p className="text-xs font-semibold text-muted-foreground">
                {a.due}
              </p>
            </div>
            <button
              type="button"
              className="rounded-full bg-card px-4 py-2 text-xs font-bold text-foreground shadow-sm transition-transform hover:scale-105"
            >
              {a.done ? 'Entregada' : 'Subir'}
            </button>
          </div>
        ))}
      </div>
    </PanelShell>
  )
}

/* ---------------- Pendientes ---------------- */
function PendientesPanel() {
  const todos = [
    'Ver el video introductorio',
    'Leer la teoría del Módulo 1',
    'Participar en el foro de la clase',
    'Jugar el crucigrama interactivo',
  ]
  return (
    <PanelShell
      title="Pendientes"
      subtitle="Pequeños pasos para un gran avance."
      icon={<CheckCircle2 className="size-5" />}
      accent="bg-butter/60 text-butter-foreground"
    >
      <ul className="grid gap-2.5">
        {todos.map((t, i) => (
          <li
            key={t}
            className="flex items-center gap-3 rounded-3xl bg-muted/70 p-4"
          >
            <span
              className={cn(
                'grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold',
                i < 1
                  ? 'bg-mint text-mint-foreground'
                  : 'bg-card text-muted-foreground',
              )}
            >
              {i < 1 ? <CheckCircle2 className="size-4" /> : i + 1}
            </span>
            <span
              className={cn(
                'text-sm font-semibold',
                i < 1
                  ? 'text-muted-foreground line-through'
                  : 'text-foreground',
              )}
            >
              {t}
            </span>
          </li>
        ))}
      </ul>
    </PanelShell>
  )
}

/* ---------------- Calendario ---------------- */
function CalendarioPanel() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1)
  const highlighted: Record<number, string> = {
    24: 'bg-mint text-mint-foreground',
    26: 'bg-pink text-pink-foreground',
    30: 'bg-lavender text-lavender-foreground',
  }
  return (
    <PanelShell
      title="Calendario"
      subtitle="Junio · todo lo que viene en tu aula."
      icon={<CalendarHeart className="size-5" />}
      accent="bg-lavender/40 text-lavender-foreground"
    >
      <div className="rounded-3xl bg-muted/60 p-4">
        <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-muted-foreground">
          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {days.map((d) => (
            <div
              key={d}
              className={cn(
                'grid aspect-square place-items-center rounded-2xl bg-card text-sm font-semibold text-foreground',
                highlighted[d],
              )}
            >
              {d}
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-2 text-xs font-semibold">
        <LegendDot color="bg-mint" label="Ensayo · 24 jun" />
        <LegendDot color="bg-pink" label="Cuestionario · 26 jun" />
        <LegendDot color="bg-lavender" label="Proyecto creativo · 30 jun" />
      </div>
    </PanelShell>
  )
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-2 text-muted-foreground">
      <span className={cn('size-3 rounded-full', color)} />
      {label}
    </span>
  )
}

function PanelShell({
  title,
  subtitle,
  icon,
  accent,
  children,
}: {
  title: string
  subtitle: string
  icon: React.ReactNode
  accent: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <span className={cn('grid size-12 place-items-center rounded-2xl', accent)}>
          {icon}
        </span>
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">
            {title}
          </h1>
          <p className="text-sm font-medium text-muted-foreground">
            {subtitle}
          </p>
        </div>
      </div>
      {children}
    </div>
  )
}
