import {
  upsertProgressRepo,
  findProgress,
  getProgressByLessons,
} from "../repositories/progress.repository";

import {
  findLessonById,
  getLessonsByCourse,
  getLessonByIdForStudent
} from "../repositories/lesson.repository";

import { findEnrollment } from "../repositories/enrollment.repository";
import { findCourseById } from "../repositories/course.repository";
import { getProgressByLesson } from "../repositories/progress.repository";




export const updateProgress = async (studentId: string, data: any) => {
  const lesson = await findLessonById(data.lessonId);
  if (!lesson) {
    throw { message: "Lesson not found", statusCode: 404 };
  }

  const enrollment = await findEnrollment(studentId, lesson.courseId);
  if (!enrollment) {
    throw { message: "Access denied: You are not enrolled in this course", statusCode: 403 };
  }

  const existing = await findProgress(studentId, data.lessonId);
  if (existing && data.watchPercentage < existing.watchPercentage) {
    throw { message: "Progress cannot go backward", statusCode: 400 };
  }

  const isCompleted = data.watchPercentage >= 90;

  return upsertProgressRepo({
    ...data,
    studentId,
    isCompleted,
    completedAt: isCompleted ? new Date() : null,
  });
};

export const getCourseProgress = async (
  studentId: string,
  courseId: string
) => {
  const course = await findCourseById(courseId);
  if (!course) {
    throw { message: "Course not found", statusCode: 404 };
  }

  const enrollment = await findEnrollment(studentId, courseId);
  if (!enrollment) {
    throw { message: "Access denied: You are not enrolled in this course", statusCode: 403 };
  }

  const lessons = await getLessonsByCourse(courseId);

  const lessonIds = lessons.map((l) => l.id);
  const progressList = await getProgressByLessons(studentId, lessonIds);

  const progressMap = new Map(
    progressList.map((p) => [p.lessonId, p])
  );

  const result = lessons.map((lesson) => {
    const progress = progressMap.get(lesson.id);

    return {
      lessonId: lesson.id,
      title: lesson.title,
      duration: lesson.duration,
      position: lesson.position,
      watchPercentage: progress?.watchPercentage || 0,
      isCompleted: progress?.isCompleted || false,
    };
  });

  const totalLessons = lessons.length;
  const completedLessons = result.filter((r) => r.isCompleted).length;

  const completionPercentage =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100);

  return {
    courseId,
    totalLessons,
    completedLessons,
    completionPercentage,
    lessons: result,
  };
};

export const getLessonProgress = async (studentId: string, lessonId: string) => {
  // Check lesson exists
  const lesson = await getLessonByIdForStudent(lessonId);

  if (!lesson) {
    throw { message: "Lesson not found", statusCode: 404 };
  }

  const enrollment = await findEnrollment(studentId, lesson.courseId);

  if (!enrollment) {
    throw { message: "Access denied: You are not enrolled in this course", statusCode: 403 };
  }

  const progress = await getProgressByLesson(studentId, lessonId);

  return progress || {
    lessonId,
    lastPosition: 0,
    watchPercentage: 0,
    isCompleted: false,
    timeSpent: 0,
  };
};