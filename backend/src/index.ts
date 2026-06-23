import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { errorHandler } from './middleware/errorHandler'
import coursesRouter from './modules/courses/courses.routes'
import authRouter from './modules/auth/auth.routes'
import enrollmentsRouter from './modules/enrollments/enrollments.routes'
import progressRouter from './modules/progress/progress.routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173' })) // allow requests from the Vite dev server
app.use(express.json())                            // parse JSON request bodies

app.use((req, _res, next) => {
  console.log(`${req.method} ${req.path}`)
  next()
})

// ─── Routes ───────────────────────────────────────────────────────────────────
// /courses    → fully implemented (starter code)
// /auth       → TODO: tickets TRZ-11, TRZ-12
// /enrollments → TODO: ticket TRZ-21
// /progress   → TODO: ticket TRZ-31

app.get('/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/courses', coursesRouter)
app.use('/auth', authRouter)
app.use('/enrollments', enrollmentsRouter)
app.use('/progress', progressRouter)

// ─── Error handler (must be last) ─────────────────────────────────────────────
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`)
  console.log('Routes: /health  /courses  /auth  /enrollments  /progress')
})
