'use client'

import { useState } from 'react'
import { MessagesSquare, SendHorizontal } from 'lucide-react'
import {
  Avatar,
  AvatarFallback,
} from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { useAva } from './ava-provider'
import { cn } from '@/lib/utils'

export function ForumChat() {
  const { messages, addMessage } = useAva()
  const [text, setText] = useState('')

  const handleSend = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    addMessage(trimmed)
    setText('')
  }

  return (
    <section className="overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 bg-pink/40 px-5 py-4">
        <span className="grid size-10 place-items-center rounded-2xl bg-card text-pink-foreground shadow-sm">
          <MessagesSquare className="size-5" />
        </span>
        <div>
          <h3 className="font-heading text-lg font-bold text-foreground">
            Actividad Foro
          </h3>
          <p className="text-xs font-semibold text-muted-foreground">
            Comparte tus ideas y conversa con la clase
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex max-h-80 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-5">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              'flex items-end gap-2.5',
              m.mine && 'flex-row-reverse',
            )}
          >
            <Avatar className="size-9 shrink-0">
              <AvatarFallback
                className={cn(
                  'text-xs font-bold',
                  m.mine
                    ? 'bg-mint text-mint-foreground'
                    : 'bg-lavender text-lavender-foreground',
                )}
              >
                {m.initials}
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                'max-w-[78%] rounded-3xl px-4 py-2.5 shadow-sm',
                m.mine
                  ? 'rounded-br-md bg-mint/60 text-foreground'
                  : 'rounded-bl-md bg-muted text-foreground',
              )}
            >
              <div className="mb-0.5 flex items-center gap-2">
                <span className="text-xs font-bold text-foreground">
                  {m.author}
                </span>
                <span className="text-[10px] font-semibold text-muted-foreground">
                  {m.time}
                </span>
              </div>
              <p className="text-sm leading-relaxed">{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Composer — always available to everyone */}
      <div className="flex items-center gap-2 border-t border-border/70 bg-card px-3 py-3 sm:px-4">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend()
          }}
          placeholder="Escribe un mensaje cariñoso para la clase..."
          aria-label="Escribe un mensaje en el foro"
          className="h-11 rounded-full border-2 border-transparent bg-muted px-4 text-sm focus-visible:border-pink"
        />
        <button
          type="button"
          onClick={handleSend}
          aria-label="Enviar mensaje"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-pink text-pink-foreground shadow-sm transition-transform hover:scale-110 active:scale-95"
        >
          <SendHorizontal className="size-5" />
        </button>
      </div>
    </section>
  )
}
