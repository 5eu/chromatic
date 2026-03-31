import { useState, useRef, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import useStore from '../store'
import { hexToOklch, oklchToHex, clampChroma } from '../utils/oklch'

export default function ColorPicker() {
  const { palettes, activeIndex, updatePaletteBase } = useStore()
  const palette = palettes[activeIndex]
  const [L, C, H] = hexToOklch(palette.base)
  
  const [hexInput, setHexInput] = useState(palette.base)
  
  useEffect(() => {
    setHexInput(palette.base)
  }, [palette.base])
  
  const handleHexChange = (e) => {
    const val = e.target.value
    setHexInput(val)
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      updatePaletteBase(activeIndex, val.toLowerCase())
    }
  }
  
  const handleLChange = (newL) => {
    const clamped = clampChroma(newL, C, H)
    const hex = oklchToHex(newL, Math.min(C, clamped), H)
    updatePaletteBase(activeIndex, hex)
  }
  
  const handleCChange = (newC) => {
    const clamped = clampChroma(L, newC, H)
    const hex = oklchToHex(L, Math.min(newC, clamped), H)
    updatePaletteBase(activeIndex, hex)
  }
  
  const handleHChange = (newH) => {
    const clamped = clampChroma(L, C, newH)
    const hex = oklchToHex(L, Math.min(C, clamped), newH)
    updatePaletteBase(activeIndex, hex)
  }

  return (
    <motion.div 
      className="bg-surface-900 border border-surface-800 rounded-xl p-5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      key={activeIndex}
    >
      <div className="flex items-center gap-4 mb-5">
        <div
          className="w-16 h-16 rounded-xl ring-1 ring-white/10 shadow-lg"
          style={{ backgroundColor: palette.base }}
        />
        <div className="flex-1">
          <label className="text-xs font-mono text-surface-500 uppercase tracking-wider block mb-1.5">
            Base Color
          </label>
          <input
            value={hexInput}
            onChange={handleHexChange}
            className="font-mono text-lg text-surface-100 bg-surface-800 px-3 py-1.5 rounded-lg w-full border border-surface-700 focus:border-accent transition-colors"
            spellCheck={false}
          />
        </div>
      </div>
      
      {/* OKLCH Sliders */}
      <div className="space-y-4">
        <OklchSlider
          label="Lightness"
          value={L}
          min={0}
          max={1}
          step={0.01}
          onChange={handleLChange}
          gradient={`linear-gradient(to right, #000, ${oklchToHex(0.5, C, H)}, #fff)`}
          displayValue={`${Math.round(L * 100)}%`}
        />
        <OklchSlider
          label="Chroma"
          value={C}
          min={0}
          max={0.4}
          step={0.005}
          onChange={handleCChange}
          gradient={`linear-gradient(to right, ${oklchToHex(L, 0, H)}, ${oklchToHex(L, clampChroma(L, 0.4, H), H)})`}
          displayValue={C.toFixed(3)}
        />
        <HueSlider
          label="Hue"
          value={H}
          onChange={handleHChange}
          displayValue={`${Math.round(H)}°`}
        />
      </div>
    </motion.div>
  )
}

function OklchSlider({ label, value, min, max, step, onChange, gradient, displayValue }) {
  const trackRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  
  const calcValue = useCallback((clientX) => {
    const rect = trackRef.current.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    return min + pct * (max - min)
  }, [min, max])
  
  const handlePointerDown = (e) => {
    e.preventDefault()
    setDragging(true)
    onChange(calcValue(e.clientX))
    trackRef.current.setPointerCapture(e.pointerId)
  }
  
  const handlePointerMove = (e) => {
    if (!dragging) return
    onChange(calcValue(e.clientX))
  }
  
  const handlePointerUp = () => {
    setDragging(false)
  }
  
  const pct = ((value - min) / (max - min)) * 100
  
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-xs font-mono text-surface-400">{label}</span>
        <span className="text-xs font-mono text-surface-300">{displayValue}</span>
      </div>
      <div
        ref={trackRef}
        className="relative h-3 rounded-full cursor-pointer"
        style={{ background: gradient }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-surface-900 shadow-md pointer-events-none"
          style={{ left: `calc(${pct}% - 8px)` }}
        />
      </div>
    </div>
  )
}

function HueSlider({ label, value, onChange, displayValue }) {
  const trackRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  
  const calcValue = useCallback((clientX) => {
    const rect = trackRef.current.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
    return pct * 360
  }, [])
  
  const handlePointerDown = (e) => {
    e.preventDefault()
    setDragging(true)
    onChange(calcValue(e.clientX))
    trackRef.current.setPointerCapture(e.pointerId)
  }
  
  const handlePointerMove = (e) => {
    if (!dragging) return
    onChange(calcValue(e.clientX))
  }
  
  const handlePointerUp = () => setDragging(false)
  
  const pct = (value / 360) * 100
  
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-xs font-mono text-surface-400">{label}</span>
        <span className="text-xs font-mono text-surface-300">{displayValue}</span>
      </div>
      <div
        ref={trackRef}
        className="relative h-3 rounded-full cursor-pointer"
        style={{
          background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)'
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div
          className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-surface-900 shadow-md pointer-events-none"
          style={{ left: `calc(${pct}% - 8px)` }}
        />
      </div>
    </div>
  )
}
