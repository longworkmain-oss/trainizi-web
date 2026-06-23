import { Request, Response, NextFunction } from 'express'
import * as coursesService from './courses.service'

// Controllers handle HTTP: read from req, call the service, write to res.
// They do NOT contain business logic or database queries — that lives in the service.

export async function listCourses(req: Request, res: Response, next: NextFunction) {
  try {
    const courses = await coursesService.getAllCourses()
    res.json(courses)
  } catch (err) {
    next(err)
  }
}

export async function getCourse(req: Request, res: Response, next: NextFunction) {
  try {
    const course = await coursesService.getCourseById(req.params.id)
    res.json(course)
  } catch (err) {
    next(err)
  }
}
