import { Request, Response, NextFunction } from 'express'

// A custom error class lets us attach an HTTP status code to any thrown error.
export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message)
    this.name = 'AppError'
  }
}

// This middleware catches any error thrown or passed to next() in a route handler.
// Express identifies error-handling middleware by its 4-parameter signature.
export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message })
  }

  // Unexpected errors: log them server-side, return a generic message to the client.
  console.error('[Unhandled error]', err)
  return res.status(500).json({ error: 'Internal server error' })
}
