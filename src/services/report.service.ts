import {
  getEnrollmentsWithCourses,
  getEnrollmentsByCourse,
} from "../repositories/enrollment.repository";

import { getLessonsByCourse } from "../repositories/lesson.repository";
import { getProgressByLessons } from "../repositories/progress.repository";
import { findCourseById } from "../repositories/course.repository";



export const getStudentReport = async (studentId: string) => {
  const enrollments = await getEnrollmentsWithCourses(studentId);

  if (!enrollments || enrollments.length === 0) {
    throw { message: "No enrollments found for student", statusCode: 404 };
  }

  const result = [];

  for (const enrollment of enrollments) {
    const course = enrollment.course;

    const lessons = await getLessonsByCourse(course.id);
    const lessonIds = lessons.map((l) => l.id);

    const progressList = await getProgressByLessons(studentId, lessonIds);

    const progressMap = new Map(
      progressList.map((p) => [p.lessonId, p])
    );

    const totalLessons = lessons.length;

    const completedLessons = lessons.filter((l) => {
      const p = progressMap.get(l.id);
      return p?.isCompleted;
    }).length;

    const completionPercentage =
      totalLessons === 0
        ? 0
        : Math.round((completedLessons / totalLessons) * 100);

    result.push({
      courseId: course.id,
      courseName: course.name,
      totalLessons,
      completedLessons,
      completionPercentage,
    });
  }

  return result;
};


export const getCourseReport = async (courseId: string) => {
  const course = await findCourseById(courseId);

  if (!course) {
    throw { message: "Course not found", statusCode: 404 };
  }

  const enrollments = await getEnrollmentsByCourse(courseId);

  const lessons = await getLessonsByCourse(courseId);
  const lessonIds = lessons.map((l) => l.id);

  const result = [];

  for (const enrollment of enrollments) {
    const student = enrollment.student;

    const progressList = await getProgressByLessons(
      student.id,
      lessonIds
    );

    const progressMap = new Map(
      progressList.map((p) => [p.lessonId, p])
    );

    const totalLessons = lessons.length;

    const completedLessons = lessons.filter((l) => {
      const p = progressMap.get(l.id);
      return p?.isCompleted;
    }).length;

    const completionPercentage =
      totalLessons === 0
        ? 0
        : Math.round((completedLessons / totalLessons) * 100);

    result.push({
      studentId: student.id,
      studentName: student.name,
      studentEmail: student.email,
      totalLessons,
      completedLessons,
      completionPercentage,
    });
  }

  return {
    courseId,
    courseName: course.name,
    totalStudents: enrollments.length,
    students: result,
  };
};