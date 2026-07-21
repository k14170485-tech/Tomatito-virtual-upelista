'use client'

import { useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Gamepad2,
  Link2,
  Paperclip,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react'
import { useAva, type GameLink } from './ava-provider'
import { EditableText } from './editable-text'
import { ForumChat } from './forum-chat'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const colorMap: Record<GameLink['color'], string> = {
  mint: 'bg-mint/50 text-mint-foreground',
  pink: 'bg-pink/50 text-pink-foreground',
  lavender: 'bg-lavender/50 text-lavender-foreground',
  butter: 'bg-butter/60 text-butter-foreground',
  sky: 'bg-sky/50 text-sky-foreground',
}

const swatchMap: Record<GameLink['color'], string> = {
  mint: 'bg-mint',
  pink: 'bg-pink',
  lavender: 'bg-lavender',
  butter: 'bg-butter',
  sky: 'bg-sky',
}

export function ModuleView() {
  const { content, updateContent, setView, isTeacher } = useAva()

  return (
    <div className="flex flex-col gap-7">
      {/* Header with back arrow */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setView('dashboard')}
          aria-label="Volver al inicio"
          className="grid size-11 shrink-0 place-items-center rounded-2xl bg-card text-foreground shadow-sm transition-transform hover:-translate-x-0.5"
        >
          <ArrowLeft className="size-5" />
        </button>
        <span className="grid size-11 place-items-center rounded-2xl bg-mint/50 text-mint-foreground">
          <BookOpen className="size-5" />
        </span>
        <div className="flex min-w-0 flex-1 items-start">
          <EditableText
            as="h1"
            value={content.theoryTitle}
            onSave={(v) => updateContent({ theoryTitle: v })}
            label="el título de la teoría"
            className="font-heading text-2xl font-bold uppercase tracking-tight text-foreground text-balance sm:text-3xl"
          />
        </div>
      </div>

      {/* Video de YouTube Directo e Interactivo */}
      <div className="relative w-full aspect-video overflow-hidden rounded-[2rem] border border-border/70 shadow-sm bg-black">
        <iframe
          src="https://www.youtube.com/embed/yYFhPO5pArc"
          title={content.moduleVideoTitle || "Video de la clase"}
          className="absolute top-0 left-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      {/* Theory text */}
      <section className="rounded-[2rem] border border-border/70 bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-butter/60 text-butter-foreground">
            <BookOpen className="size-4" />
          </span>
          <h2 className="font-heading text-lg font-bold text-foreground">
            Teoría de la clase
          </h2>
        </div>
        <div className="flex items-start">
          <EditableText
            as="p"
            multiline
            value={content.theoryText}
            onSave={(v) => updateContent({ theoryText: v })}
            label="el texto de la teoría"
            className="text-pretty text-sm leading-relaxed text-foreground/90 sm:text-base"
          />
        </div>
      </section>

      {/* Links / games */}
      <LinksSection />

      {/* Student assignment submission */}
      {!isTeacher && <AssignmentBox />}

      {/* Forum */}
      <ForumChat />
    </div>
  )
}

function LinksSection() {
  const { content, isTeacher, addLink } = useAva()

  return (
    <section className="rounded-[2rem] border border-border/70 bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid size-9 place-items-center rounded-xl bg-lavender/50 text-lavender-foreground">
          <Gamepad2 className="size-4" />
        </span>
        <h2 className="font-heading text-lg font-bold text-foreground">
          Juegos y recursos
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {content.links.map((link) => (
          <LinkCard key={link.id} link={link} />
        ))}
      </div>

      {isTeacher && (
        <button
          type="button"
          onClick={addLink}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-mint/70 bg-mint/15 p-3 text-sm font-bold text-mint-foreground transition-colors hover:bg-mint/25"
        >
          <Plus className="size-4" />
          Agregar enlace a juego o recurso
        </button>
      )}
    </section>
  )
}

function LinkCard({ link }: { link: GameLink }) {
  const { isTeacher, updateLink, removeLink } = useAva()
  const [editing, setEditing] = useState(false)

  if (editing && isTeacher) {
    return (
      <div className="flex flex-col gap-2 rounded-2xl border-2 border-dashed border-lavender bg-muted/50 p-3">
        <Input
          value={link.label}
          onChange={(e) => updateLink(link.id, { label: e.target.value })}
          placeholder="Nombre del enlace"
          className="h-9 rounded-xl bg-card text-sm"
        />
        <Input
          value={link.url}
          onChange={(e) => updateLink(link.id, { url: e.target.value })}
          placeholder="https://..."
          className="h-9 rounded-xl bg-card text-sm"
        />
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {(['mint', 'pink', 'lavender', 'butter', 'sky'] as const).map(
              (c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Color ${c}`}
                  onClick={() => updateLink(link.id, { color: c })}
                  className={cn(
                    'size-6 rounded-full ring-2 ring-offset-2 ring-offset-card transition-all',
                    swatchMap[c],
                    link.color === c ? 'ring-foreground/40' : 'ring-transparent',
                  )}
                />
              ),
            )}
          </div>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-mint-foreground"
          >
            Listo
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'group flex items-center gap-3 rounded-2xl p-3.5 shadow-sm transition-transform hover:-translate-y-0.5',
        colorMap[link.color],
      )}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-card/80">
        <Gamepad2 className="size-5" />
      </span>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-0 flex-1"
      >
        <p className="truncate text-sm font-bold text-foreground">
          {link.label}
        </p>
        <span className="flex items-center gap-1 text-xs font-semibold opacity-80">
          <Link2 className="size-3" />
          <span className="truncate">{link.url.replace(/^https?:\/\//, '')}</span>
        </span>
      </a>
      {isTeacher ? (
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            aria-label="Editar enlace"
            onClick={() => setEditing(true)}
            className="grid size-8 place-items-center rounded-full bg-card/80 text-foreground transition-transform hover:scale-110"
          >
            <Pencil className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Eliminar enlace"
            onClick={() => removeLink(link.id)}
            className="grid size-8 place-items-center rounded-full bg-card/80 text-destructive transition-transform hover:scale-110"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
      ) : (
        <ExternalLink className="size-4 shrink-0 opacity-70" />
      )}
    </div>
  )
}

function AssignmentBox() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="rounded-[2rem] border-2 border-dashed border-mint/60 bg-mint/15 p-5 shadow-sm sm:p-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid size-9 place-items-center rounded-xl bg-card text-mint-foreground">
          <Paperclip className="size-4" />
        </span>
        <h2 className="font-heading text-lg font-bold text-foreground">
          Entrega tu actividad
        </h2>
      </div>
      {submitted ? (
        <p className="rounded-2xl bg-card p-4 text-sm font-semibold text-mint-foreground">
          ¡Listo! Tu actividad fue enviada con éxito. La profe la revisará pronto. 🌷
        </p>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-2xl bg-card px-4 py-3 text-sm font-semibold text-muted-foreground shadow-sm">
            <Paperclip className="size-4" />
            Adjuntar archivo...
            <input type="file" className="sr-only" />
          </label>
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="rounded-2xl bg-mint px-6 py-3 text-sm font-bold text-mint-foreground shadow-sm transition-transform hover:scale-105"
          >
            Enviar actividad
          </button>
        </div>
      )}
    </section>
  )
}