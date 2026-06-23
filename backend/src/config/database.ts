import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

// A Pool manages multiple database connections reused across requests.
// Opening a new connection for every request is slow — the pool keeps them warm.
export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
})
