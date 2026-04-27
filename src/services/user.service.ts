import {
  createUser,
  findUserByEmail,
  getStudents,
  countStudents,
  getStudentById,
  updateUser
} from "../repositories/user.repository";

import { hashPassword } from "../utils/hash";
import { getPagination } from "../utils/pagination";



// CREATE STUDENT
export const createStudent = async (
  name: string,
  email: string,
  password: string
) => {
  const normalizedEmail = email.toLowerCase();

  const existingUser = await findUserByEmail(normalizedEmail);

  if (existingUser) {
    throw { message: "User already exists", statusCode: 409 };
  }

  const hashedPassword = await hashPassword(password);

  const user = await createUser({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    role: "STUDENT",
  });

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};


export const listStudents = async (page: number, limit: number) => {
  const { skip, take } = getPagination(page, limit);

  const [students, total] = await Promise.all([
    getStudents(skip, take),
    countStudents(),
  ]);

  return {
    data: students,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};


export const getStudent = async (id: string) => {
  const student = await getStudentById(id);

  if (!student) {
    throw { message: "Student not found", statusCode: 404 };
  }

  return student;
};

export const updateStudent = async (id: string, data: any) => {
  const existing = await getStudentById(id);

  if (!existing) {
    throw { message: "Student not found", statusCode: 404 };
  }

  if (data.password) {
    data.password = await hashPassword(data.password);
  }

  const updated = await updateUser(id, data);

  return {
    id: updated.id,
    name: updated.name,
    email: updated.email,
  };
};