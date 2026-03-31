import { motion } from 'framer-motion'
import useStore from '../store'

export default function Preview() {
  const { palettes, activeIndex } = useStore()
  const palette = palettes[activeIndex]
  const { scale } = palette

  // Pick key colors from the scale
  const bg = scale.find(s => s.name === '50')
  const bgAlt = scale.find(s => s.name === '100')
  const text = scale.find(s => s.name === '900')
  const textMuted = scale.find(s => s.name === '500')
  const primary = scale.find(s => s.name === '500')
  const primaryDark = scale.find(s => s.name === '600')
  const primaryLight = scale.find(s => s.name === '200')
  const border = scale.find(s => s.name === '200')
  
  // Dark theme picks
  const darkBg = scale.find(s => s.name === '950')
  const darkBgAlt = scale.find(s => s.name === '900')
  const darkText = scale.find(s => s.name === '50')
  const darkTextMuted = scale.find(s => s.name === '400')
  const darkBorder = scale.find(s => s.name === '800')

  return (
    <motion.div
      className="bg-surface-900 border border-surface-800 rounded-xl p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      key={`preview-${activeIndex}`}
    >
      <h3 className="text-xs font-mono text-surface-400 uppercase tracking-widest mb-4">
        Preview
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {/* Light theme card */}
        <div
          className="rounded-xl p-4 border"
          style={{ 
            backgroundColor: bg.hex, 
            borderColor: border.hex,
            color: text.hex
          }}
        >
          <div className="text-xs font-mono mb-3 opacity-50">Light Theme</div>
          
          <h4 className="text-base font-display font-600 mb-1" style={{ color: text.hex }}>
            Dashboard
          </h4>
          <p className="text-xs mb-3" style={{ color: textMuted.hex }}>
            Your daily analytics overview with real-time metrics.
          </p>
          
          {/* Mini stat cards */}
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="rounded-lg p-2" style={{ backgroundColor: primaryLight.hex }}>
              <div className="text-[10px] font-mono" style={{ color: primaryDark.hex }}>Revenue</div>
              <div className="text-sm font-600" style={{ color: text.hex }}>$12,430</div>
            </div>
            <div className="rounded-lg p-2" style={{ backgroundColor: bgAlt.hex }}>
              <div className="text-[10px] font-mono" style={{ color: textMuted.hex }}>Users</div>
              <div className="text-sm font-600" style={{ color: text.hex }}>2,847</div>
            </div>
          </div>
          
          {/* Button */}
          <button
            className="w-full py-1.5 rounded-lg text-xs font-500 text-white"
            style={{ backgroundColor: primary.hex }}
          >
            View Report
          </button>
        </div>

        {/* Dark theme card */}
        <div
          className="rounded-xl p-4 border"
          style={{ 
            backgroundColor: darkBg.hex,
            borderColor: darkBorder.hex,
            color: darkText.hex
          }}
        >
          <div className="text-xs font-mono mb-3 opacity-50">Dark Theme</div>
          
          <h4 className="text-base font-display font-600 mb-1" style={{ color: darkText.hex }}>
            Dashboard
          </h4>
          <p className="text-xs mb-3" style={{ color: darkTextMuted.hex }}>
            Your daily analytics overview with real-time metrics.
          </p>
          
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="rounded-lg p-2" style={{ backgroundColor: darkBgAlt.hex }}>
              <div className="text-[10px] font-mono" style={{ color: darkTextMuted.hex }}>Revenue</div>
              <div className="text-sm font-600" style={{ color: darkText.hex }}>$12,430</div>
            </div>
            <div className="rounded-lg p-2" style={{ backgroundColor: darkBgAlt.hex }}>
              <div className="text-[10px] font-mono" style={{ color: darkTextMuted.hex }}>Users</div>
              <div className="text-sm font-600" style={{ color: darkText.hex }}>2,847</div>
            </div>
          </div>
          
          <button
            className="w-full py-1.5 rounded-lg text-xs font-500 text-white"
            style={{ backgroundColor: primary.hex }}
          >
            View Report
          </button>
        </div>
      </div>

      {/* Typography showcase */}
      <div className="mt-4 pt-4 border-t border-surface-800">
        <div className="text-xs font-mono text-surface-500 mb-2">Typography on surfaces</div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { bg: scale[0], fg: scale[9], label: '50/900' },
            { bg: scale[4], fg: scale[0], label: '400/50' },
            { bg: scale[10], fg: scale[2], label: '950/200' },
          ].map(({ bg, fg, label }) => (
            <div
              key={label}
              className="rounded-lg px-3 py-2 text-center"
              style={{ backgroundColor: bg.hex, color: fg.hex }}
            >
              <div className="text-sm font-500">Aa</div>
              <div className="text-[9px] font-mono opacity-70">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
