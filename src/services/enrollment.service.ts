import { createEnrollmentRepo } from "../repositories/enrollment.repository";
import { findUserById } from "../repositories/user.repository";
import { findCourseById } from "../repositories/course.repository";
import { deleteEnrollmentRepo, findEnrollmentById, getEnrollmentsByStudent, getEnrollmentsByCourse } from "../repositories/enrollment.repository";
import { Prisma } from "@prisma/client";

export const enrollStudent = async (
  studentId: string,
  courseId: string,
  adminId: string
) => {
  const student = await findUserById(studentId);
  if (!student || student.role !== "STUDENT") {
    throw { message: "Student not found", statusCode: 404 };
  }

  const course = await findCourseById(courseId);
  if (!course) {
    throw { message: "Course not found", statusCode: 404 };
  }

  try {
    return await createEnrollmentRepo({
      studentId,
      courseId,
      assignedBy: adminId,
    });
  } catch (err: unknown) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      throw { message: "Already enrolled", statusCode: 409 };
    }
    throw err;
  }
};

export const deleteEnrollment = async (id: string) => {
  const enrollment = await findEnrollmentById(id);

  if (!enrollment || enrollment.isDeleted) {
    throw { message: "Enrollment not found", statusCode: 404 };
  }

  await deleteEnrollmentRepo(id);
};


export const getStudentEnrollments = async (studentId: string) => {
  const result = await getEnrollmentsByStudent(studentId);
  const enrollments = Array.isArray(result) ? result : result.enrollments;
  
  return enrollments.map(e => e.course);
};

export const getCourseEnrollments = async (courseId: string) => {
  const enrollments = await getEnrollmentsByCourse(courseId);

  return enrollments.map(e => ({
    id: e.student.id,
    name: e.student.name,
    email: e.student.email,
  }));
};