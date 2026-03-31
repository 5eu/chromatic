import { useState } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store'
import { scaleToCss, scaleToTailwind, scaleToOklchCss } from '../utils/oklch'

export default function ExportPanel() {
  const { palettes, activeIndex, exportFormat, setExportFormat, setCopied, copiedText } = useStore()
  const palette = palettes[activeIndex]
  const [exportAll, setExportAll] = useState(false)

  const formats = [
    { id: 'css', label: 'CSS Variables' },
    { id: 'tailwind', label: 'Tailwind Config' },
    { id: 'oklch', label: 'OKLCH CSS' },
  ]

  const getCode = () => {
    const targets = exportAll ? palettes : [palette]
    return targets.map(p => {
      switch (exportFormat) {
        case 'css': return scaleToCss(p.name, p.scale)
        case 'tailwind': return scaleToTailwind(p.name, p.scale)
        case 'oklch': return scaleToOklchCss(p.name, p.scale)
        default: return ''
      }
    }).join('\n\n')
  }

  const code = getCode()

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied('export')
  }

  return (
    <motion.div
      className="bg-surface-900 border border-surface-800 rounded-xl p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xs font-mono text-surface-400 uppercase tracking-widest">
          Export
        </h3>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={exportAll}
              onChange={e => setExportAll(e.target.checked)}
              className="w-3 h-3 accent-accent"
            />
            <span className="text-xs text-surface-400">All palettes</span>
          </label>
        </div>
      </div>

      {/* Format tabs */}
      <div className="flex gap-1 mb-4 bg-surface-800 rounded-lg p-1">
        {formats.map(f => (
          <button
            key={f.id}
            onClick={() => setExportFormat(f.id)}
            className={`flex-1 px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
              exportFormat === f.id
                ? 'bg-surface-700 text-surface-100'
                : 'text-surface-500 hover:text-surface-300'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Code block */}
      <div className="relative">
        <pre className="bg-surface-950 border border-surface-800 rounded-lg p-4 overflow-x-auto text-xs font-mono text-surface-300 max-h-64 overflow-y-auto leading-relaxed">
          {code}
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 px-3 py-1 bg-surface-800 hover:bg-surface-700 text-surface-400 hover:text-surface-200 text-xs font-mono rounded-md border border-surface-700 transition-colors"
        >
          {copiedText === 'export' ? '✓ Copied' : 'Copy'}
        </button>
      </div>
    </motion.div>
  )
}
