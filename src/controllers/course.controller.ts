import { Request, Response, NextFunction } from "express";
import { createCourse } from "../services/course.service";
import { deleteCourse, listCourses, updateCourse  } from "../services/course.service";
import { sendSuccess, sendPaginated } from "../utils/response";


export const createCourseHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, description } = req.body;
    const adminId = (req as any).user.id;

    const course = await createCourse(name, description, adminId);

    return sendSuccess(res, "Course created successfully", course, 201);
  } catch (err) {
    next(err);
  }
};


export const deleteCourseHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    await deleteCourse(id);

    sendSuccess(res, "Course deleted successfully", null, 200);
  } catch (err) {
    next(err);
  }
};


export const getCoursesHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const result = await listCourses(page, limit);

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


export const updateCourseHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const updated = await updateCourse(id, req.body);

    sendSuccess(res, "Course updated successfully", updated, 200);
  } catch (err) {
    next(err);
  }
};