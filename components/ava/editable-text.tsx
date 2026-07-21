'use client'

import { useState } from 'react'
import { Check, Pencil, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAva } from './ava-provider'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

type EditableTextProps = {
  value: string
  onSave: (value: string) => void
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  multiline?: boolean
  /** screen-reader label for the edit button */
  label?: string
}

export function EditableText({
  value,
  onSave,
  as = 'p',
  className,
  multiline = false,
  label = 'este texto',
}: EditableTextProps) {
  const { isTeacher } = useAva()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)

  const Tag = as

  if (editing && isTeacher) {
    return (
      <div className="flex w-full items-start gap-2">
        {multiline ? (
          <Textarea
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="min-h-28 rounded-2xl border-2 border-dashed border-mint bg-card/80 font-sans text-base"
          />
        ) : (
          <Input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="rounded-2xl border-2 border-dashed border-mint bg-card/80 font-sans text-base"
          />
        )}
        <div className="flex shrink-0 gap-1.5 pt-1">
          <button
            type="button"
            aria-label="Guardar cambios"
            onClick={() => {
              onSave(draft)
              setEditing(false)
            }}
            className="grid size-9 place-items-center rounded-full bg-mint text-mint-foreground transition-transform hover:scale-110"
          >
            <Check className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Cancelar"
            onClick={() => {
              setDraft(value)
              setEditing(false)
            }}
            className="grid size-9 place-items-center rounded-full bg-pink text-pink-foreground transition-transform hover:scale-110"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    )
  }

  return (
    <span
      className={cn(
        'group/edit relative inline-flex max-w-full items-start gap-2',
        isTeacher && 'rounded-2xl ring-mint/0 transition-all',
      )}
    >
      <Tag className={className}>{value}</Tag>
      {isTeacher && (
        <button
          type="button"
          aria-label={`Editar ${label}`}
          onClick={() => {
            setDraft(value)
            setEditing(true)
          }}
          className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-butter text-butter-foreground opacity-70 shadow-sm transition-all hover:scale-110 hover:opacity-100"
        >
          <Pencil className="size-3.5" />
        </button>
      )}
    </span>
  )
}
