import { motion } from 'framer-motion'
import useStore from '../store'
import { contrastRatio, wcagLevel } from '../utils/oklch'

export default function ScaleView() {
  const { palettes, activeIndex, setCopied, copiedText } = useStore()
  const palette = palettes[activeIndex]
  const { scale } = palette

  const handleCopy = (hex) => {
    navigator.clipboard.writeText(hex)
    setCopied(hex)
  }

  return (
    <motion.div
      className="bg-surface-900 border border-surface-800 rounded-xl p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      key={`scale-${activeIndex}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono text-surface-400 uppercase tracking-widest">
          Color Scale — {palette.name}
        </h3>
        <div className="flex gap-1 items-center">
          <span className="text-xs text-surface-500">Click to copy</span>
        </div>
      </div>

      {/* Full width strip */}
      <div className="flex rounded-lg overflow-hidden mb-4 h-12">
        {scale.map((swatch, i) => (
          <motion.button
            key={swatch.name}
            className="flex-1 relative group"
            style={{ backgroundColor: swatch.hex }}
            onClick={() => handleCopy(swatch.hex)}
            whileHover={{ flex: 2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <span className={`absolute inset-0 flex items-center justify-center text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity ${
              swatch.L > 0.6 ? 'text-surface-900' : 'text-surface-50'
            }`}>
              {copiedText === swatch.hex ? '✓' : swatch.name}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Detailed swatches */}
      <div className="grid grid-cols-11 gap-1">
        {scale.map((swatch, i) => (
          <motion.button
            key={swatch.name}
            className="group"
            onClick={() => handleCopy(swatch.hex)}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <div
              className="aspect-square rounded-lg ring-1 ring-white/5 mb-1 transition-transform group-hover:scale-110 group-hover:ring-white/20"
              style={{ backgroundColor: swatch.hex }}
            />
            <div className="text-center">
              <div className="text-[10px] font-mono text-surface-400">{swatch.name}</div>
              <div className="text-[9px] font-mono text-surface-600 group-hover:text-surface-400 transition-colors">
                {copiedText === swatch.hex ? 'copied!' : swatch.hex}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* OKLCH details */}
      <div className="mt-4 pt-4 border-t border-surface-800">
        <h4 className="text-xs font-mono text-surface-500 mb-2">OKLCH Values</h4>
        <div className="grid grid-cols-11 gap-1">
          {scale.map(s => (
            <div key={s.name} className="text-center">
              <div className="text-[8px] font-mono text-surface-600 leading-tight">
                L {s.L}
              </div>
              <div className="text-[8px] font-mono text-surface-600 leading-tight">
                C {s.C}
              </div>
              <div className="text-[8px] font-mono text-surface-600 leading-tight">
                H {s.H}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
