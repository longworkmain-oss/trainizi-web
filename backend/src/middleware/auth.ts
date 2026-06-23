import { Request, Response, NextFunction } from 'express'

// ─── TODO: Ticket TRZ-13 ──────────────────────────────────────────────────────
//
// This middleware is intentionally not implemented yet.
//
// When a route uses requireAuth, it should:
//   1. Read the Authorization header: "Bearer <token>"
//   2. Verify the token using JWT_SECRET from environment
//   3. Decode the payload and attach it to req.user
//   4. Call next() if valid, or return 401 if invalid/missing
//
// The types you need are already defined in src/types/index.ts (JwtPayload).
// The library to use: jsonwebtoken (already installed)
//
// Until this is implemented, any protected route returns 501.

export function requireAuth(_req: Request, res: Response, _next: NextFunction) {
  res.status(501).json({
    error: 'Authentication not implemented yet',
    hint: 'See ticket TRZ-13 to implement this middleware',
  })
}
