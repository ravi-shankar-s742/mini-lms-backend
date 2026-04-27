import { Router } from "express";

import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { validate } from "../middlewares/validate.middleware";

import {
  getMyCoursesHandler,
  updateProgressHandler,
  getCourseProgressHandler,
  getLessonHandler,
  getLessonProgressHandler,
  getCourseDetailsHandler
} from "../controllers/student.controller";


import {
  progressSchema,
  getCourseProgressSchema,
} from "../validators/progress.validator";


const router = Router();

router.get(
  "/courses",
  authenticate,
  authorize("STUDENT"),
  getMyCoursesHandler
);

router.post(
  "/progress",
  authenticate,
  authorize("STUDENT"),
  validate(progressSchema),
  updateProgressHandler
);

router.get(
  "/courses/:courseId/progress",
  authenticate,
  authorize("STUDENT"),
  validate(getCourseProgressSchema),
  getCourseProgressHandler
);

router.get(
  "/lessons/:lessonId",
  authenticate,
  authorize("STUDENT"),
  getLessonHandler
);

router.get(
  "/progress/:lessonId",
  authenticate,
  authorize("STUDENT"),
  getLessonProgressHandler
);

router.get(
  "/courses/:courseId",
  authenticate,
  authorize("STUDENT"),
  getCourseDetailsHandler
);

export default router;