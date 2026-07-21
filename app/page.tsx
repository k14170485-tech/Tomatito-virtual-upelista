'use client'

import { Sparkles } from 'lucide-react'
import { AvaProvider, useAva } from '@/components/ava/ava-provider'
import { TopBar } from '@/components/ava/top-bar'
import { BottomNav } from '@/components/ava/bottom-nav'
import { DashboardView } from '@/components/ava/dashboard-view'
import { ModuleView } from '@/components/ava/module-view'
import { SubjectSelector } from '@/components/ava/subject-selector'

function TeacherBanner() {
  const { isTeacher } = useAva()
  if (!isTeacher) return null
  return (
    <div className="mx-auto mb-5 flex max-w-5xl items-center gap-2 rounded-2xl border border-lavender/60 bg-lavender/30 px-4 py-2.5 text-xs font-bold text-lavender-foreground sm:text-sm">
      <Sparkles className="size-4 shrink-0" />
      Modo Docente activo · toca los lápices y engranajes para editar textos,
      colores, videos y enlaces.
    </div>
  )
}

function AvaShell() {
  const { view } = useAva()

  if (view === 'subjects') {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <TopBar />
        <main className="flex-1">
          <SubjectSelector />
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
        <TeacherBanner />
        {view === 'dashboard' ? <DashboardView /> : <ModuleView />}
      </main>
      <BottomNav />
    </div>
  )
}

export default function Page() {
  return (
    <AvaProvider>
      <AvaShell />
    </AvaProvider>
  )
}
