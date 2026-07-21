'use client'

import Image from 'next/image'
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAva, subjects, type Subject } from './ava-provider'

const cardColorMap: Record<Subject['color'], string> = {
  mint: 'bg-mint/40 hover:bg-mint/55',
  pink: 'bg-pink/40 hover:bg-pink/55',
  lavender: 'bg-lavender/40 hover:bg-lavender/55',
  butter: 'bg-butter/50 hover:bg-butter/65',
  sky: 'bg-sky/40 hover:bg-sky/55',
}

const pillColorMap: Record<Subject['color'], string> = {
  mint: 'bg-mint text-mint-foreground',
  pink: 'bg-pink text-pink-foreground',
  lavender: 'bg-lavender text-lavender-foreground',
  butter: 'bg-butter text-butter-foreground',
  sky: 'bg-sky text-sky-foreground',
}

export function SubjectSelector() {
  const { selectSubject, isTeacher } = useAva()

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="mb-8 text-center sm:mb-10">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-lavender/40 px-4 py-1.5 text-xs font-bold text-lavender-foreground sm:text-sm">
          <Sparkles className="size-4" />
          Tus materias del semestre
        </span>
        <h1 className="text-pretty font-heading text-3xl font-bold text-foreground sm:text-5xl">
          ¿Qué vamos a explorar hoy?
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          Elige una materia para entrar a tu aula virtual llena de videos,
          juegos y actividades.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            type="button"
            onClick={() => selectSubject(subject)}
            aria-label={`Entrar a ${subject.name}`}
            className={cn(
              'group flex items-center gap-4 rounded-[2rem] border border-border/60 p-4 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-md sm:p-5',
              cardColorMap[subject.color],
            )}
          >
            <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-3xl bg-card/70 shadow-inner sm:size-24">
              <Image
                src={subject.image || '/placeholder.svg'}
                alt=""
                width={96}
                height={96}
                className="size-full object-cover"
              />
            </div>

            <div className="min-w-0 flex-1">
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold',
                  pillColorMap[subject.color],
                )}
              >
                <BookOpen className="size-3" />
                {subject.modules} módulos
              </span>
              <h2 className="mt-1.5 text-balance font-heading text-lg font-bold leading-tight text-foreground sm:text-xl">
                {subject.name}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {subject.description}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold text-foreground/70">
                {subject.teacher}
              </p>
            </div>

            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-card/80 text-foreground shadow-sm transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-5" />
            </span>
          </button>
        ))}
      </div>

      {isTeacher && (
        <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-dashed border-lavender/60 bg-lavender/20 px-4 py-3 text-xs font-bold text-lavender-foreground sm:text-sm">
          <Sparkles className="size-4 shrink-0" />
          Modo Docente · al entrar a una materia podrás editar todo su
          contenido.
        </div>
      )}
    </div>
  )
}
