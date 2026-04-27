import { getEnrollmentsByStudent } from "../repositories/enrollment.repository";

export const getMyCourses = async (
  studentId: string,
  page: number,
  limit: number
) => {
  const skip = (page - 1) * limit;

  const result = await getEnrollmentsByStudent(
    studentId,
    skip,
    limit
  );

  if (!("enrollments" in result)) {
    throw new Error("Pagination data not returned");
  }

  const { enrollments, total } = result;

  const courses = enrollments
    .map((e) => e.course)
    .filter((c) => !c.isDeleted);

  return {
    courses,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};