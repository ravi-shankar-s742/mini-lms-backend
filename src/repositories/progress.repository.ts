import { prisma } from "../config/db";

export const upsertProgressRepo = async (data: any) => {
  return prisma.videoProgress.upsert({
    where: {
      studentId_lessonId: {
        studentId: data.studentId,
        lessonId: data.lessonId
      },
    },
    update: {
      lastPosition: data.lastPosition,
      watchPercentage: data.watchPercentage,
      isCompleted: data.isCompleted,
      completedAt: data.completedAt
    },
    create: {
      studentId: data.studentId,
      lessonId: data.lessonId,
      lastPosition: data.lastPosition,
      watchPercentage: data.watchPercentage,
      isCompleted: data.isCompleted,
      completedAt: data.completedAt
    },
  });
};

export const findProgress = async (studentId: string, lessonId: string) => {
  return prisma.videoProgress.findUnique({
    where: {
      studentId_lessonId: {
        studentId,
        lessonId,
      },
    },
  });
};

export const getProgressByLessons = async (studentId: string, lessonIds: string[]) => {
  return prisma.videoProgress.findMany({
    where: {
      studentId,
      lessonId: { in: lessonIds },
    },
  });
};

export const getProgressByLesson = async (studentId: string, lessonId: string) => {
  return prisma.videoProgress.findUnique({
    where: {
      studentId_lessonId: {
        studentId,
        lessonId,
      },
    },
  });
};