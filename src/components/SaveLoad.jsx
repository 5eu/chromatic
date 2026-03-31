import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useStore from '../store'

export default function SaveLoad() {
  const { palettes, loadPalettes, setCopied, copiedText } = useStore()
  const [saved, setSaved] = useState([])
  const [showSaved, setShowSaved] = useState(false)
  const [saveName, setSaveName] = useState('')

  useEffect(() => {
    fetchSaved()
  }, [])

  const fetchSaved = async () => {
    try {
      const res = await fetch('/api/palettes')
      if (res.ok) {
        const data = await res.json()
        setSaved(data)
      }
    } catch (e) {
      console.error('Failed to fetch palettes:', e)
    }
  }

  const handleSave = async () => {
    const name = saveName.trim() || `Palette ${new Date().toLocaleDateString()}`
    try {
      const res = await fetch('/api/palettes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          colors: palettes.map(p => ({ name: p.name, base: p.base })),
        }),
      })
      if (res.ok) {
        setSaveName('')
        setCopied('saved')
        fetchSaved()
      }
    } catch (e) {
      console.error('Failed to save:', e)
    }
  }

  const handleLoad = (item) => {
    loadPalettes(item.colors)
    setShowSaved(false)
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/palettes/${id}`, { method: 'DELETE' })
      fetchSaved()
    } catch (e) {
      console.error('Failed to delete:', e)
    }
  }

  return (
    <motion.div
      className="bg-surface-900 border border-surface-800 rounded-xl p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
    >
      <h3 className="text-xs font-mono text-surface-400 uppercase tracking-widest mb-4">
        Save / Load
      </h3>

      {/* Save */}
      <div className="flex gap-2 mb-3">
        <input
          value={saveName}
          onChange={e => setSaveName(e.target.value)}
          placeholder="Palette name..."
          className="flex-1 bg-surface-800 text-surface-200 text-sm px-3 py-2 rounded-lg border border-surface-700 placeholder-surface-600 focus:border-accent transition-colors"
        />
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-accent hover:bg-accent/80 text-white text-sm font-500 rounded-lg transition-colors"
        >
          {copiedText === 'saved' ? '✓ Saved' : 'Save'}
        </button>
      </div>

      {/* Saved list toggle */}
      <button
        onClick={() => setShowSaved(!showSaved)}
        className="w-full px-3 py-2 bg-surface-800 hover:bg-surface-700 text-surface-400 text-sm rounded-lg border border-surface-700 transition-colors flex items-center justify-between"
      >
        <span>Saved Palettes ({saved.length})</span>
        <span className="text-xs">{showSaved ? '▲' : '▼'}</span>
      </button>

      <AnimatePresence>
        {showSaved && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 space-y-1 overflow-hidden"
          >
            {saved.length === 0 && (
              <div className="text-xs text-surface-600 text-center py-4">
                No saved palettes yet
              </div>
            )}
            {saved.map(item => (
              <div
                key={item._id}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-800 hover:bg-surface-700 transition-colors group"
              >
                {/* Color dots preview */}
                <div className="flex gap-0.5 shrink-0">
                  {item.colors.slice(0, 5).map((c, i) => (
                    <div
                      key={i}
                      className="w-3 h-3 rounded-sm"
                      style={{ backgroundColor: c.base }}
                    />
                  ))}
                </div>
                <button
                  onClick={() => handleLoad(item)}
                  className="flex-1 text-left text-sm text-surface-300 hover:text-surface-100 truncate"
                >
                  {item.name}
                </button>
                <span className="text-[10px] text-surface-600">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="opacity-0 group-hover:opacity-100 text-surface-600 hover:text-danger text-xs transition-opacity"
                >
                  ✕
                </button>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
