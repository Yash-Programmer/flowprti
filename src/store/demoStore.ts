import { create } from 'zustand'
import type { Persona } from '@/types'

interface DemoState {
  persona: Persona
  activeWorkspaceId: string
  setPersona: (p: Persona) => void
  setActiveWorkspace: (id: string) => void
  reset: () => void
}

const INITIAL: Pick<DemoState, 'persona' | 'activeWorkspaceId'> = {
  persona: 'maya',
  activeWorkspaceId: 'ws-studio31',
}

export const useDemoStore = create<DemoState>((set) => ({
  ...INITIAL,
  setPersona: (p) => set({ persona: p }),
  setActiveWorkspace: (id) => set({ activeWorkspaceId: id }),
  reset: () => set({ ...INITIAL }),
}))
