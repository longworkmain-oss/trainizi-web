import { Router } from 'express'

// ─── TODO: Ticket TRZ-21 ─────────────────────────────────────────────────────
//
// This module is intentionally empty. Your job is to implement it.
//
// Endpoints to add (all require authentication — use requireAuth middleware):
//   GET    /enrollments        — list all enrollments for the logged-in user
//   POST   /enrollments        — enroll the logged-in user in a course
//   DELETE /enrollments/:id    — unenroll the logged-in user from a course
//
// Create:
//   enrollments.service.ts    — SQL queries for enrollments
//   enrollments.controller.ts — HTTP handling
//
// Import requireAuth from ../../middleware/auth

const router = Router()

// Your routes go here

export default router
