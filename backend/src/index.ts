import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()
app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json())

app.get('/', (_req, res) => {
  res.send({ status: 'Aerocode backend', uptime: process.uptime() })
})

// Aircraft CRUD
app.get('/aircraft', async (_req, res) => {
  const list = await prisma.aircraft.findMany({ include: { parts: true } })
  res.json(list)
})

app.post('/aircraft', async (req, res) => {
  const { serial, model, manufacturer } = req.body
  const a = await prisma.aircraft.create({ data: { serial, model, manufacturer } })
  res.status(201).json(a)
})

// Parts
app.get('/parts', async (_req, res) => {
  const parts = await prisma.part.findMany({ include: { aircraft: true } })
  res.json(parts)
})

app.post('/parts', async (req, res) => {
  const { code, name, description, aircraftId } = req.body
  const p = await prisma.part.create({ data: { code, name, description, aircraftId } })
  res.status(201).json(p)
})

// Compatibility endpoints for frontend (Portuguese field names)
app.get('/aeronaves', async (_req, res) => {
  const aircrafts = await prisma.aircraft.findMany({ include: { parts: true } })
  const mapped = aircrafts.map(a => ({
    codigo: a.serial,
    modelo: a.model,
    fabricante: a.manufacturer,
    tipo: null,
    capacidade: null,
    alcance: null,
    pecas: a.parts.map(p => ({
      codigo: p.code,
      nome: p.name,
      tipo: null,
      fornecedor: p.description ?? '',
      status: null
    }))
  }))
  res.json(mapped)
})

app.post('/aeronaves', async (req, res) => {
  const { codigo, modelo, tipo, capacidade, alcance } = req.body
  // Map frontend fields to Prisma schema
  const a = await prisma.aircraft.create({ data: { serial: codigo, model: modelo, manufacturer: 'from-spa' } })
  res.status(201).json({
    codigo: a.serial,
    modelo: a.model,
    fabricante: a.manufacturer,
    tipo: tipo ?? null,
    capacidade: capacidade ?? null,
    alcance: alcance ?? null
  })
})

app.get('/pecas', async (_req, res) => {
  const parts = await prisma.part.findMany({ include: { aircraft: true } })
  const mapped = parts.map(p => ({
    codigo: p.code,
    nome: p.name,
    tipo: null,
    fornecedor: p.aircraft?.manufacturer ?? (p.description ?? ''),
    status: null,
    aircraftId: p.aircraftId
  }))
  res.json(mapped)
})

app.post('/pecas', async (req, res) => {
  const { nome, tipo, fornecedor, status, codigo, aircraftId } = req.body
  const codeToUse = codigo ?? `spa-${Date.now()}`
  const p = await prisma.part.create({ data: { code: codeToUse, name: nome, description: fornecedor ?? status ?? '', aircraftId: aircraftId ?? null } })
  res.status(201).json({
    codigo: p.code,
    nome: p.name,
    tipo: tipo ?? null,
    fornecedor: p.description ?? '',
    status: status ?? null,
    aircraftId: p.aircraftId
  })
})

// Auth
app.post('/auth/login', async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) return res.status(400).json({ success: false, error: 'missing_fields' })
  const user = await prisma.user.findUnique({ where: { username } })
  if (!user) return res.status(200).json({ success: false, error: 'no_user' })
  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(200).json({ success: false, error: 'wrong_password' })
  // Do not return password
  const safeUser = { id: user.id, username: user.username, name: user.name, role: user.role }
  return res.json({ success: true, user: safeUser })
})

// Ensure default admin exists on startup
;(async () => {
  try {
    const count = await prisma.user.count()
    if (count === 0) {
      const hashed = await bcrypt.hash('admin', 10)
      await prisma.user.create({ data: { username: 'admin', password: hashed, name: 'Administrator', role: 'admin' } })
      console.log('Created default admin/admin user')
    }
  } catch (err) {
    console.error('Error ensuring admin user:', err)
  }
})()

const port = process.env.PORT ? Number(process.env.PORT) : 3333
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})
