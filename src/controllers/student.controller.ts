import { Request, Response, NextFunction } from "express";
import { getMyCourses } from "../services/student.service";
import {
  updateProgress,
  getCourseProgress,
  getLessonProgress
} from "../services/progress.service";
import { sendSuccess, sendPaginated } from "../utils/response";
import { getLessonForStudent } from "../services/lesson.service";
import { getCourseDetailsForStudent } from "../services/course.service";


export const getMyCoursesHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = (req as any).user.id;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await getMyCourses(studentId, page, limit);

    return sendPaginated(
      res,
      "Courses fetched successfully",
      result.courses,
      result.meta,
      200
    );
  } catch (err) {
    next(err);
  }
};


export const updateProgressHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = (req as any).user.id;

    const progress = await updateProgress(studentId, req.body);

    return sendSuccess(res, "Progress updated", progress, 200);
  } catch (err) {
    next(err);
  }
};


export const getCourseProgressHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const studentId = (req as any).user.id;
    const { courseId } = req.params;

    const data = await getCourseProgress(studentId, courseId);

    return sendSuccess(res, "Course progress fetched", data, 200);
  } catch (err) {
    next(err);
  }
};


export const getLessonHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = (req as any).user.id;
    const { lessonId } = req.params;

    const lesson = await getLessonForStudent(studentId, lessonId);

    return res.status(200).json({
      success: true,
      message: "Lesson fetched successfully",
      data: lesson,
    });
  } catch (err) {
    next(err);
  }
};


export const getLessonProgressHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = (req as any).user.id;
    const { lessonId } = req.params;

    const progress = await getLessonProgress(studentId, lessonId);

    return res.status(200).json({
      success: true,
      message: "Lesson progress fetched",
      data: progress,
    });
  } catch (err) {
    next(err);
  }
};


export const getCourseDetailsHandler = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = (req as any).user.id;
    const { courseId } = req.params;

    const course = await getCourseDetailsForStudent(studentId, courseId);

    return res.status(200).json({
      success: true,
      message: "Course details fetched",
      data: course,
    });
  } catch (err) {
    next(err);
  }
};