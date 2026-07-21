'use client'

import Image from 'next/image'
import { Bell } from 'lucide-react'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAva } from './ava-provider'
import { RoleSwitcher } from './role-switcher'

export function TopBar() {
  const { isTeacher, activeSubject, goToSubjects } = useAva()

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Logo */}
        <button
          type="button"
          onClick={goToSubjects}
          aria-label="Volver al selector de materias"
          className="flex items-center gap-2.5 rounded-2xl transition-transform hover:scale-[1.02]"
        >
          <div className="grid size-11 place-items-center overflow-hidden rounded-2xl bg-mint/40 shadow-sm">
            <Image
              src="/upel.jpg"
              alt="Logo de la universidad"
              width={44}
              height={44}
              className="size-full object-cover"
            />
          </div>
          <div className="hidden text-left leading-tight sm:block">
            <p className="font-heading text-lg font-bold text-foreground">
              {activeSubject ? activeSubject.name : 'Tomatito virtual Upelista'}
            </p>
            <p className="text-[11px] font-semibold text-muted-foreground">
              {activeSubject ? activeSubject.teacher : 'Aula Virtual'}
            </p>
          </div>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3">
          <RoleSwitcher />

          <button
            type="button"
            aria-label="Notificaciones"
            className="relative grid size-10 place-items-center rounded-full bg-butter/60 text-butter-foreground transition-transform hover:scale-105"
          >
            <Bell className="size-5" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-pink ring-2 ring-card" />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Menú de perfil"
              className="rounded-full ring-2 ring-lavender/60 transition-transform hover:scale-105"
            >
              <Avatar className="size-10">
                <AvatarImage src="/avatar-student.png" alt="" />
                <AvatarFallback className="bg-lavender text-lavender-foreground">
                  {isTeacher ? 'PL' : 'TU'}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-2xl border-border/70"
            >
              <DropdownMenuLabel className="font-heading">
                {isTeacher ? 'Profe Mtgkn' : 'Hola, estudiante'}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="rounded-xl">Mi perfil</DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl">
                Configuración
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-xl">
                Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
