import Header from './components/Header'
import PaletteSidebar from './components/PaletteSidebar'
import ColorPicker from './components/ColorPicker'
import ScaleView from './components/ScaleView'
import ContrastMatrix from './components/ContrastMatrix'
import Preview from './components/Preview'
import ExportPanel from './components/ExportPanel'
import SaveLoad from './components/SaveLoad'

export default function App() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <PaletteSidebar />
        <main className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="max-w-5xl mx-auto space-y-5">
            {/* Row 1: Picker + Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <ColorPicker />
              <Preview />
            </div>

            {/* Row 2: Full-width scale */}
            <ScaleView />

            {/* Row 3: Contrast */}
            <ContrastMatrix />

            {/* Row 4: Export + Save */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <ExportPanel />
              <SaveLoad />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
