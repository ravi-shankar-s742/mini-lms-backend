import { prisma } from "../config/db";

export const createCourseRepo = async (data: any) => {
  return prisma.course.create({
    data
  });
};

export const findCourseById = async (id: string) => {
  return prisma.course.findFirst({
    where: {
      id,
      isDeleted: false
    },
  });
};

export const findCourseByName = async (name: string) => {
  return prisma.course.findFirst({
    where: {
      name,
      isDeleted: false
    },
  });
};

export const deleteCourseRepo = async (id: string) => {
  return prisma.course.update({
    where: { id },
    data: {
      isDeleted: true,
      deletedAt: new Date()
    },
  });
};

export const getCoursesWithLessons = async () => {
  return prisma.course.findMany({
    where: {
      isDeleted: false,
    },
    include: {
      lessons: {
        where: {
          isDeleted: false,
        },
        orderBy: {
          position: "asc",
        },
      },
    },
  });
};

export const updateCourseRepo = async (id: string, data: any) => {
  return prisma.course.update({
    where: { id },
    data,
  });
};

export const getCourseByIdWithLessons = async (courseId: string) => {
  return prisma.course.findFirst({
    where: {
      id: courseId,
      isDeleted: false,
    },
    include: {
      lessons: {
        where: {
          isDeleted: false,
        },
        orderBy: {
          position: "asc",
        },
      },
    },
  });
};

export const getCoursesPaginated = async (
  skip: number,
  take: number
) => {
  const [courses, total] = await Promise.all([
    prisma.course.findMany({
      where: { isDeleted: false },
      skip,
      take,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        description: true,
        createdAt: true,
      },
    }),

    prisma.course.count({
      where: { isDeleted: false },
    }),
  ]);

  return { courses, total };
};