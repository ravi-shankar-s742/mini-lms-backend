import { Request, Response, NextFunction } from "express";
import {
  createStudent,
  listStudents,
  getStudent,
  updateStudent
} from "../services/user.service";
import {
  getStudentReport,
  getCourseReport,
} from "../services/report.service";
import { sendSuccess } from "../utils/response";


export const createStudentHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name, email, password } = req.body;

    const student = await createStudent(name, email, password);

    return sendSuccess(res, "Student created successfully", student, 201);
  } catch (err) {
    next(err);
  }
};


export const getStudentsHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const result = await listStudents(page, limit);

    return sendSuccess(res, "Students fetched successfully", result, 200);
  } catch (err) {
    next(err);
  }
};


export const getStudentByIdHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const student = await getStudent(id);

    return sendSuccess(res, "Student fetched successfully", student, 200);
  } catch (err) {
    next(err);
  }
};


export const getStudentReportHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { studentId } = req.params;

    const data = await getStudentReport(studentId);

    return sendSuccess(res, "Student report fetched", data, 200);
  } catch (err) {
    next(err);
  }
};


export const getCourseReportHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { courseId } = req.params;

    const data = await getCourseReport(courseId);

    return sendSuccess(res, "Course report fetched", data, 200);
  } catch (err) {
    next(err);
  }
};

export const updateStudentHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    const updated = await updateStudent(id, req.body);

    sendSuccess(res, "Student updated successfully", updated, 200);
  } catch (err) {
    next(err);
  }
};