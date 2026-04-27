import { Request, Response, NextFunction } from "express";
import { enrollStudent } from "../services/enrollment.service";
import { deleteEnrollment, getStudentEnrollments, getCourseEnrollments } from "../services/enrollment.service";
import { sendSuccess } from "../utils/response";



export const enrollStudentHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId, courseId } = req.body;
    const adminId = (req as any).user.id;

    const enrollment = await enrollStudent(studentId, courseId, adminId);

    return sendSuccess(res, "Student enrolled successfully", enrollment, 201);
  } catch (err) {
    next(err);
  }
};


export const deleteEnrollmentHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    await deleteEnrollment(id);

    sendSuccess(res, "Enrollment removed successfully", null, 200);
  } catch (err) {
    next(err);
  }
};


export const getStudentEnrollmentsHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId } = req.params;

    const data = await getStudentEnrollments(studentId);

    sendSuccess(res, "Student enrollments fetched", data, 200);
  } catch (err) {
    next(err);
  }
};

export const getCourseEnrollmentsHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { courseId } = req.params;

    const data = await getCourseEnrollments(courseId);

    sendSuccess(res, "Course enrollments fetched", data, 200);
  } catch (err) {
    next(err);
  }
};