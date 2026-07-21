'use client'

import Image from 'next/image'
import { Play, Upload } from 'lucide-react'
import { useAva } from './ava-provider'
import { cn } from '@/lib/utils'

type VideoPlaceholderProps = {
  poster: string
  title: string
  className?: string
}

export function VideoPlaceholder({
  poster,
  title,
  className,
}: VideoPlaceholderProps) {
  const { isTeacher } = useAva()

  return (
    <div
      className={cn(
        'group relative aspect-video w-full overflow-hidden rounded-[2rem] border-4 border-card shadow-[0_18px_40px_-18px_rgba(120,90,70,0.45)]',
        className,
      )}
    >
      <Image
        src={poster || '/placeholder.svg'}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 800px"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/10" />

      {/* Play button */}
      <button
        type="button"
        aria-label={`Reproducir: ${title}`}
        className="absolute inset-0 grid place-items-center"
      >
        <span className="grid size-20 place-items-center rounded-full bg-card/90 text-mint-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play className="size-8 translate-x-0.5 fill-current" />
        </span>
      </button>

      {/* Caption chip */}
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="max-w-[70%] truncate rounded-full bg-card/90 px-4 py-1.5 text-sm font-semibold text-foreground shadow-sm">
          {title}
        </span>
        {isTeacher && (
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-full bg-butter px-3 py-1.5 text-xs font-bold text-butter-foreground shadow-sm transition-transform hover:scale-105"
          >
            <Upload className="size-3.5" />
            Cambiar video
          </button>
        )}
      </div>
    </div>
  )
}
