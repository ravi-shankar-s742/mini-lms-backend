import { Request, Response, NextFunction } from "express";
import { createLesson, deleteLesson, updateLesson } from "../services/lesson.service";
import { sendSuccess } from "../utils/response";

export const createLessonHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { courseId } = req.params;

    const lesson = await createLesson(courseId, req.body);

    return sendSuccess(res, "Lesson created successfully", lesson, 201);
  } catch (err) {
    next(err);
  }
};

export const deleteLessonHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    await deleteLesson(id);

    sendSuccess(res, "Lesson deleted successfully", null, 200);
  } catch (err) {
    next(err);
  }
};


export const updateLessonHandler = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const updated = await updateLesson(id, req.body);

    sendSuccess(res, "Lesson updated successfully", updated, 200);
  } catch (err) {
    next(err);
  }
};