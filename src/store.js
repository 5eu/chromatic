import { create } from 'zustand'
import { generateScale } from './utils/oklch'

const DEFAULT_COLORS = [
  { name: 'indigo', base: '#6366f1' },
  { name: 'emerald', base: '#10b981' },
  { name: 'amber', base: '#f59e0b' },
  { name: 'rose', base: '#f43f5e' },
  { name: 'cyan', base: '#06b6d4' },
]

const useStore = create((set, get) => ({
  // Active palette
  palettes: DEFAULT_COLORS.map(c => ({
    ...c,
    scale: generateScale(c.base),
  })),
  
  // Currently selected palette index
  activeIndex: 0,
  
  // Export format
  exportFormat: 'css', // 'css' | 'tailwind' | 'oklch'
  
  // Show contrast matrix
  showContrast: false,
  
  // UI state
  copiedText: null,
  
  setActiveIndex: (i) => set({ activeIndex: i }),
  
  setExportFormat: (f) => set({ exportFormat: f }),
  
  toggleContrast: () => set(s => ({ showContrast: !s.showContrast })),
  
  updatePaletteBase: (index, newBase) => {
    const palettes = [...get().palettes]
    palettes[index] = {
      ...palettes[index],
      base: newBase,
      scale: generateScale(newBase),
    }
    set({ palettes })
  },
  
  updatePaletteName: (index, name) => {
    const palettes = [...get().palettes]
    palettes[index] = { ...palettes[index], name }
    set({ palettes })
  },
  
  addPalette: (name, base) => {
    const palettes = [...get().palettes, {
      name,
      base,
      scale: generateScale(base),
    }]
    set({ palettes, activeIndex: palettes.length - 1 })
  },
  
  removePalette: (index) => {
    const palettes = get().palettes.filter((_, i) => i !== index)
    const activeIndex = Math.min(get().activeIndex, palettes.length - 1)
    set({ palettes, activeIndex })
  },
  
  setCopied: (text) => {
    set({ copiedText: text })
    setTimeout(() => set({ copiedText: null }), 2000)
  },
  
  // Load from saved
  loadPalettes: (data) => {
    const palettes = data.map(p => ({
      ...p,
      scale: generateScale(p.base),
    }))
    set({ palettes, activeIndex: 0 })
  },
}))

export default useStore
