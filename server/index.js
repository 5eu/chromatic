import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import Palette from './models/Palette.js'

const app = express()
const PORT = process.env.PORT || 3001
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/chromatic'

app.use(cors())
app.use(express.json())

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('📦 MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err))

// GET all saved palettes
app.get('/api/palettes', async (req, res) => {
  try {
    const palettes = await Palette.find().sort({ createdAt: -1 }).limit(50)
    res.json(palettes)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST save a new palette
app.post('/api/palettes', async (req, res) => {
  try {
    const { name, colors } = req.body
    const palette = await Palette.create({ name, colors })
    res.status(201).json(palette)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// DELETE a palette
app.delete('/api/palettes/:id', async (req, res) => {
  try {
    await Palette.findByIdAndDelete(req.params.id)
    res.json({ ok: true })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET palette by id
app.get('/api/palettes/:id', async (req, res) => {
  try {
    const palette = await Palette.findById(req.params.id)
    if (!palette) return res.status(404).json({ error: 'Not found' })
    res.json(palette)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`🎨 Chromatic server on http://localhost:${PORT}`)
})
