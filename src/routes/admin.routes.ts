import { Router } from "express";

import { authenticate } from "../middlewares/auth.middleware";
import { authorize } from "../middlewares/role.middleware";
import { validate } from "../middlewares/validate.middleware";
import { deleteCourseHandler } from "../controllers/course.controller";

import {
  createStudentHandler,
  getStudentsHandler,
  getStudentByIdHandler,
  updateStudentHandler,
  getStudentReportHandler,
  getCourseReportHandler,
} from "../controllers/admin.controller";


import { createCourseHandler, getCoursesHandler, updateCourseHandler } from "../controllers/course.controller";
import { createLessonHandler, deleteLessonHandler, updateLessonHandler } from "../controllers/lesson.controller";
import { enrollStudentHandler, deleteEnrollmentHandler, getCourseEnrollmentsHandler, getStudentEnrollmentsHandler } from "../controllers/enrollment.controller";

import {
  createStudentSchema,
  getStudentByIdSchema,
  updateStudentSchema,
} from "../validators/user.validator";

import { createCourseSchema } from "../validators/course.validator";
import { createLessonSchema } from "../validators/lesson.validator";
import { enrollSchema } from "../validators/enrollment.validator";
import {
  courseReportSchema,
  studentReportSchema,
} from "../validators/report.validator";


const router = Router();


router.post(
  "/students",
  authenticate,
  authorize("ADMIN"),
  validate(createStudentSchema),
  createStudentHandler
);

router.get(
  "/students",
  authenticate,
  authorize("ADMIN"),
  getStudentsHandler
);

router.get(
  "/students/:id",
  authenticate,
  authorize("ADMIN"),
  validate(getStudentByIdSchema),
  getStudentByIdHandler
);

router.put(
  "/students/:id",
  authenticate,
  authorize("ADMIN"),
  validate(updateStudentSchema),
  updateStudentHandler
);

router.post(
  "/courses",
  authenticate,
  authorize("ADMIN"),
  validate(createCourseSchema),
  createCourseHandler
);

router.post(
  "/courses/:courseId/lessons",
  authenticate,
  authorize("ADMIN"),
  validate(createLessonSchema),
  createLessonHandler
);

router.post(
  "/enrollments",
  authenticate,
  authorize("ADMIN"),
  validate(enrollSchema),
  enrollStudentHandler
);

router.get(
  "/reports/students/:studentId/progress",
  authenticate,
  authorize("ADMIN"),
  validate(studentReportSchema),
  getStudentReportHandler
);

router.get(
  "/reports/courses/:courseId",
  authenticate,
  authorize("ADMIN"),
  validate(courseReportSchema),
  getCourseReportHandler
);

router.put(
  "/lessons/:id",
  authenticate,
  authorize("ADMIN"),
  updateLessonHandler
);

router.get(
  "/courses",
  authenticate,
  authorize("ADMIN"),
  getCoursesHandler
);


router.get(
  "/enrollments/student/:studentId",
  authenticate,
  authorize("ADMIN"),
  getStudentEnrollmentsHandler
);

router.get(
  "/enrollments/course/:courseId",
  authenticate,
  authorize("ADMIN"),
  getCourseEnrollmentsHandler
);


router.put(
  "/courses/:id",
  authenticate,
  authorize("ADMIN"),
  updateCourseHandler
);

router.delete(
  "/courses/:id",
  authenticate,
  authorize("ADMIN"),
  deleteCourseHandler
);


router.delete(
  "/lessons/:id",
  authenticate,
  authorize("ADMIN"),
  deleteLessonHandler
);


router.delete(
  "/enrollments/:id",
  authenticate,
  authorize("ADMIN"),
  deleteEnrollmentHandler
);

export default router;

