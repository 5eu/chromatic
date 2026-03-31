import { motion } from 'framer-motion'

export default function Header() {
  return (
    <header className="border-b border-surface-800 bg-surface-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo: prismatic diamond */}
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-amber-500 rounded-md rotate-45 scale-[0.7]" />
            <div className="absolute inset-0 bg-gradient-to-tl from-cyan-400 via-emerald-400 to-yellow-400 rounded-md rotate-45 scale-[0.7] opacity-50 blur-sm" />
          </div>
          <h1 className="font-display font-700 text-xl tracking-tight text-surface-50">
            Chromatic
          </h1>
          <span className="text-xs font-mono text-surface-500 bg-surface-900 px-2 py-0.5 rounded-full">
            OKLCH
          </span>
        </motion.div>
        
        <motion.p 
          className="text-sm text-surface-500 hidden sm:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Perceptually uniform color systems
        </motion.p>
      </div>
    </header>
  )
}
