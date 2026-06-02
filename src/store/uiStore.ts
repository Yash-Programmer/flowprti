import { create } from 'zustand'

interface UiState {
  commandPaletteOpen: boolean
  personaPickerOpen: boolean
  helpDrawerOpen: boolean
  setCommandPalette: (open: boolean) => void
  setPersonaPicker: (open: boolean) => void
  setHelpDrawer: (open: boolean) => void
  reset: () => void
}

export const useUiStore = create<UiState>((set) => ({
  commandPaletteOpen: false,
  personaPickerOpen: false,
  helpDrawerOpen: false,
  setCommandPalette: (open) => set({ commandPaletteOpen: open }),
  setPersonaPicker: (open) => set({ personaPickerOpen: open }),
  setHelpDrawer: (open) => set({ helpDrawerOpen: open }),
  reset: () => set({ commandPaletteOpen: false, personaPickerOpen: false, helpDrawerOpen: false }),
}))
