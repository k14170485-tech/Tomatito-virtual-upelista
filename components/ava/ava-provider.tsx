'use client'

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react'

export type Role = 'teacher' | 'student'
export type View = 'subjects' | 'dashboard' | 'module'
export type Tab = 'inicio' | 'actividades' | 'pendientes' | 'calendario'

export type Subject = {
  id: string
  name: string
  teacher: string
  description: string
  image: string
  color: 'mint' | 'pink' | 'lavender' | 'butter' | 'sky'
  modules: number
}

export const subjects: Subject[] = [
  {
    id: 'Teorías del Desarrollo Infantil',
    name: 'Teorías del Desarrollo Infantil',
    teacher: 'Profe Mgtkn',
    description: 'Aprende de manera interactiva todo sobre las teorias del desarrollo.',
    image: '/subject-planificacion.png',
    color: 'mint',
    modules: 6,
  },
  {
    id: 'plastica',
    name: 'Expresión Plástica',
    teacher: 'Profe Camila',
    description: 'Colores, texturas y creatividad para pequeñas manitos.',
    image: '/subject-plastica.png',
    color: 'pink',
    modules: 5,
  },
  {
    id: 'literatura',
    name: 'Literatura Infantil',
    teacher: 'Profe Mateo',
    description: 'Cuentos, rimas y mundos mágicos para imaginar juntos.',
    image: '/subject-literatura.png',
    color: 'lavender',
    modules: 7,
  },
  {
    id: 'musica',
    name: 'Música y Movimiento',
    teacher: 'Profe Sofía',
    description: 'Ritmo, canciones y juegos para mover el cuerpecito.',
    image: '/subject-musica.png',
    color: 'butter',
    modules: 4,
  },
]

export type GameLink = {
  id: string
  label: string
  url: string
  color: 'mint' | 'pink' | 'lavender' | 'butter' | 'sky'
}

export type ForumMessage = {
  id: string
  author: string
  avatar?: string
  initials: string
  text: string
  time: string
  mine?: boolean
}

export type Content = {
  welcomeTitle: string
  welcomeSubtitle: string
  introVideoTitle: string
  introVideoUrl?: string
  moduleLabel: string
  moduleSubtitle: string
  theoryTitle: string
  theoryText: string
  moduleVideoTitle: string
  moduleVideoUrl?: string
  links: GameLink[]
}

const initialContent: Content = {
  welcomeTitle: '¡BIENVENIDOS!',
  welcomeSubtitle:
    'Nos alegra muchísimo tenerte aquí. Mira el video de bienvenida y comienza tu aventura de aprendizaje.',
  introVideoTitle: 'Video introductorio del curso',
  moduleLabel: 'MÓDULO 1',
  moduleSubtitle: 'Introducción al universo del conocimiento',
  theoryTitle: 'TEORÍA DEL DESARROLLO DE JEAN PIAGET',
  theoryText:
    'En este módulo exploraremos los conceptos fundamentales del tema. Lee con calma, observa el video de la clase y no olvides participar en el foro. ¡Aprender juntos es mucho más divertido!',
  moduleVideoTitle: 'Clase: tema principal del módulo',
  moduleVideoUrl: 'https://www.youtube.com/embed/yYFhPO5pArc',
  links: [
    {
      id: 'l1',
      label: 'Juego: Rompecabezas de 8 piezas',
      url: 'https://profekoko.my.canva.site/rompecabezas-editable-de-8-piezas',
      color: 'mint',
    },
    {
      id: 'l2',
      label: 'Juego: Sitio Web Profe Koko',
      url: 'https://profekoko.my.canva.site/',
      color: 'pink',
    },
    {
      id: 'l3',
      label: 'Recurso: Lectura complementaria',
      url: 'https://example.com/lectura',
      color: 'lavender',
    },
  ],
}

const initialMessages: ForumMessage[] = [
  {
    id: 'm1',
    author: 'Profe Mgtkn',
    initials: 'PM',
    text: '¡Hola a todas y todos! Cuéntenme, ¿qué fue lo que más les gustó del video de la clase?',
    time: '09:15',
  },
  {
    id: 'm2',
    author: 'Mateo R.',
    initials: 'MR',
    text: 'A mí me encantó la parte de los ejemplos. ¡Quedó súper claro!',
    time: '09:22',
  },
  {
    id: 'm3',
    author: 'Sofía G.',
    initials: 'SG',
    text: 'Yo tengo una dudita sobre el segundo concepto, ¿lo podemos repasar?',
    time: '09:30',
  },
]

type AvaContextType = {
  role: Role
  setRole: (r: Role) => void
  view: View
  setView: (v: View) => void
  activeSubject: Subject | null
  selectSubject: (s: Subject) => void
  goToSubjects: () => void
  tab: Tab
  setTab: (t: Tab) => void
  content: Content
  updateContent: (patch: Partial<Content>) => void
  updateLink: (id: string, patch: Partial<GameLink>) => void
  addLink: () => void
  removeLink: (id: string) => void
  messages: ForumMessage[]
  addMessage: (text: string) => void
  isTeacher: boolean
}

const AvaContext = createContext<AvaContextType | null>(null)

export function AvaProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('student')
  const [view, setView] = useState<View>('subjects')
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null)
  const [tab, setTab] = useState<Tab>('inicio')
  const [content, setContent] = useState<Content>(initialContent)
  const [messages, setMessages] = useState<ForumMessage[]>(initialMessages)

  const selectSubject = (s: Subject) => {
    setActiveSubject(s)
    setTab('inicio')
    setView('dashboard')
  }

  const goToSubjects = () => {
    setView('subjects')
    setActiveSubject(null)
  }

  const updateContent = (patch: Partial<Content>) =>
    setContent((c) => ({ ...c, ...patch }))

  const updateLink = (id: string, patch: Partial<GameLink>) =>
    setContent((c) => ({
      ...c,
      links: c.links.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }))

  const addLink = () =>
    setContent((c) => ({
      ...c,
      links: [
        ...c.links,
        {
          id: `l${Date.now()}`,
          label: 'Nuevo enlace educativo',
          url: 'https://',
          color: (['mint', 'pink', 'lavender', 'butter', 'sky'] as const)[
            c.links.length % 5
          ],
        },
      ],
    }))

  const removeLink = (id: string) =>
    setContent((c) => ({ ...c, links: c.links.filter((l) => l.id !== id) }))

  const addMessage = (text: string) =>
    setMessages((m) => [
      ...m,
      {
        id: `m${Date.now()}`,
        author: 'Tú',
        initials: 'TU',
        text,
        time: new Date().toLocaleTimeString('es', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        mine: true,
      },
    ])

  return (
    <AvaContext.Provider
      value={{
        role,
        setRole,
        view,
        setView,
        activeSubject,
        selectSubject,
        goToSubjects,
        tab,
        setTab,
        content,
        updateContent,
        updateLink,
        addLink,
        removeLink,
        messages,
        addMessage,
        isTeacher: role === 'teacher',
      }}
    >
      {children}
    </AvaContext.Provider>
  )
}

export function useAva() {
  const ctx = useContext(AvaContext)
  if (!ctx) throw new Error('useAva must be used within AvaProvider')
  return ctx
}