import mongoose from 'mongoose'

const paletteSchema = new mongoose.Schema({
  name: { type: String, required: true },
  colors: [{
    name: { type: String, required: true },
    base: { type: String, required: true },
  }],
}, { timestamps: true })

export default mongoose.model('Palette', paletteSchema)
