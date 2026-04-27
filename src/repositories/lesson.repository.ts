import { prisma } from "../config/db";

export const getLastLessonPosition = async (courseId: string) => {
  const lesson = await prisma.lesson.findFirst({
    where: {
      courseId,
      isDeleted: false,
    },
    orderBy: { position: "desc" },
  });

  return lesson?.position ?? 0;
};

export const createLessonRepo = async (data: any) => {
  return prisma.lesson.create({ data });
};

export const findLessonById = async (id: string) => {
  return prisma.lesson.findFirst({
    where: {
      id,
      isDeleted: false,
    },
  });
};

export const getLessonsByCourse = async (courseId: string) => {
  return prisma.lesson.findMany({
    where: {
      courseId,
      isDeleted: false,
    },
    orderBy: { position: "asc" },
  });
};

export const findLessonByTitleAndCourse = async (
  title: string,
  courseId: string
) => {
  return prisma.lesson.findFirst({
    where: {
      title,
      courseId,
      isDeleted: false,
    },
  });
};

export const deleteLessonRepo = async (id: string) => {
  return prisma.lesson.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};

export const deleteCourseRepo = async (id: string) => {
  return prisma.course.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};

export const updateLessonRepo = async (id: string, data: any) => {
  return prisma.lesson.update({
    where: { id },
    data,
  });
};

export const getLessonByIdForStudent = async (lessonId: string) => {
  return prisma.lesson.findFirst({
    where: {
      id: lessonId,
      isDeleted: false,
    },
  });
};