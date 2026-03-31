import { motion } from 'framer-motion'
import useStore from '../store'
import { contrastRatio, wcagLevel } from '../utils/oklch'

export default function ContrastMatrix() {
  const { palettes, activeIndex, showContrast, toggleContrast } = useStore()
  const palette = palettes[activeIndex]
  const { scale } = palette

  // Pick key steps for matrix (too many gets unreadable)
  const keySteps = scale.filter(s => 
    ['50', '100', '300', '500', '700', '900', '950'].includes(s.name)
  )

  return (
    <motion.div
      className="bg-surface-900 border border-surface-800 rounded-xl p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono text-surface-400 uppercase tracking-widest">
          WCAG Contrast Matrix
        </h3>
        <button
          onClick={toggleContrast}
          className={`text-xs font-mono px-3 py-1 rounded-md border transition-colors ${
            showContrast 
              ? 'bg-accent/20 border-accent/40 text-accent' 
              : 'bg-surface-800 border-surface-700 text-surface-400 hover:text-surface-200'
          }`}
        >
          {showContrast ? 'Hide Details' : 'Show Details'}
        </button>
      </div>

      {/* Quick contrast check: white and black on each swatch */}
      <div className="grid grid-cols-11 gap-1 mb-4">
        {scale.map(swatch => {
          const whiteRatio = contrastRatio(swatch.hex, '#ffffff')
          const blackRatio = contrastRatio(swatch.hex, '#000000')
          const whiteLevel = wcagLevel(whiteRatio)
          const blackLevel = wcagLevel(blackRatio)
          
          return (
            <div key={swatch.name} className="text-center">
              <div
                className="aspect-square rounded-md flex flex-col items-center justify-center text-[9px] font-mono leading-tight gap-0.5"
                style={{ backgroundColor: swatch.hex }}
              >
                <span className="text-white drop-shadow-sm">
                  {whiteRatio.toFixed(1)}
                </span>
                <span className="text-black">
                  {blackRatio.toFixed(1)}
                </span>
              </div>
              <div className="mt-1 flex gap-0.5 justify-center">
                <WcagBadge level={whiteLevel} size="tiny" />
                <WcagBadge level={blackLevel} size="tiny" dark />
              </div>
            </div>
          )
        })}
      </div>

      {/* Full matrix */}
      {showContrast && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-x-auto"
        >
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-1 text-[10px] font-mono text-surface-500" />
                {keySteps.map(s => (
                  <th key={s.name} className="p-1 text-[10px] font-mono text-surface-500">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {keySteps.map(row => (
                <tr key={row.name}>
                  <td className="p-1 text-[10px] font-mono text-surface-500 text-right pr-2">
                    <div className="flex items-center gap-1 justify-end">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: row.hex }} />
                      {row.name}
                    </div>
                  </td>
                  {keySteps.map(col => {
                    const ratio = contrastRatio(row.hex, col.hex)
                    const level = wcagLevel(ratio)
                    return (
                      <td key={col.name} className="p-1 text-center">
                        <div
                          className={`text-[10px] font-mono rounded-md px-1 py-0.5 ${
                            level === 'AAA' ? 'bg-success/20 text-success' :
                            level === 'AA' ? 'bg-emerald-500/15 text-emerald-400' :
                            level === 'AA Large' ? 'bg-warning/20 text-warning' :
                            'bg-danger/10 text-danger/70'
                          }`}
                        >
                          {ratio.toFixed(1)}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {/* Legend */}
      <div className="flex gap-4 mt-3 pt-3 border-t border-surface-800">
        <LegendItem color="bg-success/20 text-success" label="AAA (≥7:1)" />
        <LegendItem color="bg-emerald-500/15 text-emerald-400" label="AA (≥4.5:1)" />
        <LegendItem color="bg-warning/20 text-warning" label="AA Large (≥3:1)" />
        <LegendItem color="bg-danger/10 text-danger/70" label="Fail (<3:1)" />
      </div>
    </motion.div>
  )
}

function WcagBadge({ level, size = 'normal', dark = false }) {
  const colors = {
    'AAA': 'bg-success',
    'AA': 'bg-emerald-500',
    'AA Large': 'bg-warning',
    'Fail': 'bg-danger/50',
  }
  
  return (
    <div className={`${colors[level]} rounded-full ${size === 'tiny' ? 'w-1.5 h-1.5' : 'w-2 h-2'}`} />
  )
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className={`${color} text-[9px] font-mono px-1.5 py-0.5 rounded`}>
        {label.split(' ')[0]}
      </div>
      <span className="text-[10px] text-surface-500">{label}</span>
    </div>
  )
}
