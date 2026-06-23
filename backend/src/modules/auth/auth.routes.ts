import { Router } from 'express'

// ─── TODO: Ticket TRZ-11 & TRZ-12 ────────────────────────────────────────────
//
// This module is intentionally empty. Your job is to implement it.
//
// Endpoints to add:
//   POST /auth/register  — create a new user account
//   POST /auth/login     — verify credentials, return a JWT
//   GET  /auth/me        — return the logged-in user's profile (requires requireAuth)
//
// Create these files to implement this module:
//   auth.service.ts      — business logic: hash passwords, verify, sign tokens
//   auth.controller.ts   — HTTP handling: read body, call service, send response
//
// Then register the routes below and import this router in src/index.ts.

const router = Router()

// Your routes go here

export default router
