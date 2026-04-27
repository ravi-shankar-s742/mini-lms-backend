import { prisma } from "../config/db";

export const findUserByEmail = async (email: string) => {
  return prisma.user.findUnique({
    where: { email },
  });
};

export const createUser = async (data: any) => {
  return prisma.user.create({
    data,
  });
};

export const getStudents = async (skip: number, take: number) => {
  return prisma.user.findMany({
    where: { role: "STUDENT" },
    skip,
    take,
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });
};

export const countStudents = async () => {
  return prisma.user.count({
    where: { role: "STUDENT" },
  });
};

export const getStudentById = async (id: string) => {
  return prisma.user.findFirst({
    where: {
      id,
      role: "STUDENT",
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });
};

export const findUserById = async (id: string) => {
  return prisma.user.findUnique({ where: { id } });
};

export const updateUser = async (id: string, data: any) => {
  return prisma.user.update({
    where: { id },
    data,
  });
};