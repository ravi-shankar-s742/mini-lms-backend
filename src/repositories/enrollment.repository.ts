import { prisma } from "../config/db";

export const getEnrollmentsByStudent = async (
  studentId: string,
  skip?: number,
  take?: number
) => {
  // PAGINATED version
  if (skip !== undefined && take !== undefined) {
    const [enrollments, total] = await Promise.all([
      prisma.enrollment.findMany({
        where: { studentId, isDeleted: false },
        skip,
        take,
        include: {
          course: {
            select: {
              id: true,
              name: true,
              description: true,
              isDeleted: true
            },
          },
        },
      }),
      prisma.enrollment.count({
        where: { studentId, isDeleted: false },
      }),
    ]);

    return { enrollments, total };
  }

  // NORMAL (old behavior)
  return prisma.enrollment.findMany({
    where: { studentId, isDeleted: false },
    include: {
      course: {
        include: {
          lessons: {
            where: { isDeleted: false },
          },
        },
      },
    },
  });
};

export const createEnrollmentRepo = async (data: any) => {
  return prisma.enrollment.create({ data });
};

export const findEnrollment = async (studentId: string, courseId: string) => {
  return prisma.enrollment.findFirst({
    where: {
      studentId,
      courseId,
      isDeleted: false,
    },
  });
};

export const getEnrollmentsWithCourses = async (studentId: string) => {
  return prisma.enrollment.findMany({
    where: { studentId, isDeleted: false },
    include: {
      course: true,
    },
  });
};

export const getEnrollmentsByCourse = async (courseId: string) => {
  return prisma.enrollment.findMany({
    where: { courseId, isDeleted: false },
    include: {
      student: true,
    },
  });
};

export const findEnrollmentById = async (id: string) => {
  return prisma.enrollment.findFirst({
    where: {
      id,
      isDeleted: false,
    },
  });
};

export const deleteEnrollmentRepo = async (id: string) => {
  return prisma.enrollment.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date(),
    },
  });
};