import { Router } from 'express'
import * as coursesController from './courses.controller'

const router = Router()

router.get('/', coursesController.listCourses)
router.get('/:id', coursesController.getCourse)

export default router
