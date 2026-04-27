import { createLessonRepo } from "../repositories/lesson.repository";
import { findCourseById } from "../repositories/course.repository";
import { getLastLessonPosition, findLessonByTitleAndCourse, deleteLessonRepo, findLessonById, updateLessonRepo, getLessonByIdForStudent  } from "../repositories/lesson.repository";
import { findEnrollment } from "../repositories/enrollment.repository";

export const createLesson = async (courseId: string, data: any) => {
  const course = await findCourseById(courseId);

  if (!course) {
    throw { message: "Course not found", statusCode: 404 };
  }

  const existing = await findLessonByTitleAndCourse(
    data.title,
    courseId
  );

  if (existing) {
    throw { message: "Lesson already exists in this course", statusCode: 409 };
  }

  const lastPosition = await getLastLessonPosition(courseId);

  return createLessonRepo({
    ...data,
    courseId,
    position: lastPosition + 1,
  });
};

export const deleteLesson = async (id: string) => {
  const lesson = await findLessonById(id);

  if (!lesson || lesson.isDeleted) {
    throw { message: "Lesson not found", statusCode: 404 };
  }

  await deleteLessonRepo(id);
};


export const updateLesson = async (id: string, data: any) => {
  const lesson = await findLessonById(id);

  if (!lesson) {
    throw { message: "Lesson not found", statusCode: 404 };
  }

  return updateLessonRepo(id, data);
};


export const getLessonForStudent = async (studentId: string, lessonId: string) => {
  const lesson = await getLessonByIdForStudent(lessonId);

  if (!lesson) {
    throw { message: "Lesson not found", statusCode: 404 };
  }


  const enrollment = await findEnrollment(studentId, lesson.courseId);

  if (!enrollment) {
    throw { message: "Access denied: You are not enrolled in this course", statusCode: 403 };
  }

  return {
    id: lesson.id,
    title: lesson.title,
    description: lesson.description,
    videoUrl: lesson.videoUrl,
    duration: lesson.duration,
    position: lesson.position,
  };
};