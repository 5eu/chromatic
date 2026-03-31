import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store'

export default function PaletteSidebar() {
  const { palettes, activeIndex, setActiveIndex, addPalette, removePalette, updatePaletteBase, updatePaletteName } = useStore()

  const handleAdd = () => {
    const hue = Math.floor(Math.random() * 360)
    const hex = hslToHex(hue, 70, 55)
    addPalette(`color-${palettes.length + 1}`, hex)
  }

  return (
    <aside className="w-64 border-r border-surface-800 bg-surface-950 flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-surface-800">
        <h2 className="text-xs font-mono font-500 text-surface-400 uppercase tracking-widest mb-3">
          Palettes
        </h2>
        <button
          onClick={handleAdd}
          className="w-full px-3 py-2 bg-surface-900 hover:bg-surface-800 text-surface-300 text-sm rounded-lg border border-surface-700 transition-colors flex items-center justify-center gap-2"
        >
          <span className="text-lg leading-none">+</span>
          Add Color
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <AnimatePresence>
          {palettes.map((palette, i) => (
            <motion.div
              key={`${palette.name}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <button
                onClick={() => setActiveIndex(i)}
                className={`w-full px-3 py-2.5 rounded-lg text-left flex items-center gap-3 transition-all group ${
                  activeIndex === i
                    ? 'bg-surface-800 border border-surface-600'
                    : 'bg-transparent border border-transparent hover:bg-surface-900'
                }`}
              >
                <div
                  className="w-5 h-5 rounded-md shrink-0 ring-1 ring-white/10"
                  style={{ backgroundColor: palette.base }}
                />
                <div className="flex-1 min-w-0">
                  <input
                    value={palette.name}
                    onChange={e => updatePaletteName(i, e.target.value)}
                    onClick={e => e.stopPropagation()}
                    className="text-sm text-surface-200 bg-transparent w-full truncate focus:text-surface-50 outline-none"
                    spellCheck={false}
                  />
                  <div className="text-xs font-mono text-surface-500 mt-0.5">
                    {palette.base}
                  </div>
                </div>
                {palettes.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removePalette(i)
                    }}
                    className="opacity-0 group-hover:opacity-100 text-surface-600 hover:text-danger text-xs transition-opacity px-1 py-0.5"
                  >
                    ✕
                  </button>
                )}
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </aside>
  )
}

// Simple HSL to hex for random color generation
function hslToHex(h, s, l) {
  s /= 100
  l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}
