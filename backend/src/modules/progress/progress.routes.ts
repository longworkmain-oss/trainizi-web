import { Router } from 'express'

// ─── TODO: Ticket TRZ-31 ─────────────────────────────────────────────────────
//
// This module is intentionally empty. Your job is to implement it.
//
// Endpoints to add (all require authentication):
//   GET    /progress/:courseId    — get all completed lesson IDs for a course
//   POST   /progress              — mark a lesson as complete
//   DELETE /progress/:lessonId    — mark a lesson as incomplete
//
// Create:
//   progress.service.ts    — SQL queries for lesson_progress
//   progress.controller.ts — HTTP handling
//
// Business rule: a user can only track progress for courses they are enrolled in.
// Enforcing this is part of the ticket.

const router = Router()

// Your routes go here

export default router
