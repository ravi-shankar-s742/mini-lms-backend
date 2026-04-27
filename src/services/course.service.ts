import { createCourseRepo, findCourseByName, findCourseById, updateCourseRepo, getCoursesWithLessons, deleteCourseRepo, getCourseByIdWithLessons, getCoursesPaginated  } from "../repositories/course.repository";
import { getEnrollmentsByCourse, findEnrollment } from "../repositories/enrollment.repository";


export const createCourse = async (
  name: string,
  description: string,
  adminId: string
) => {
  const existing = await findCourseByName(name.toLowerCase());

  if (existing) {
    throw { message: "Course already exists", statusCode: 409 };
  }

  return createCourseRepo({
    name: name.toLowerCase(),
    description,
    createdBy: adminId,
  });
};


export const deleteCourse = async (id: string) => {
  const course = await findCourseById(id);

  if (!course || course.isDeleted) {
    throw { message: "Course not found", statusCode: 404 };
  }

  const enrollments = await getEnrollmentsByCourse(id);

  if (enrollments.length > 0) {
    throw {
      message: "Cannot delete course with enrolled students",
      statusCode: 400,
    };
  }

  await deleteCourseRepo(id);
};

export const listCourses = async (page: number, limit: number) => {
  const skip = (page - 1) * limit;

  const { courses, total } = await getCoursesPaginated(skip, limit);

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


export const updateCourse = async (id: string, data: any) => {
  const course = await findCourseById(id);

  if (!course || course.isDeleted) {
    throw { message: "Course not found", statusCode: 404 };
  }

  return updateCourseRepo(id, data);
};


export const getCourseDetailsForStudent = async (
  studentId: string,
  courseId: string
) => {
  const course = await getCourseByIdWithLessons(courseId);

  if (!course) {
    throw { message: "Course not found", statusCode: 404 };
  }

  const enrollment = await findEnrollment(studentId, courseId);

  if (!enrollment) {
    throw { message: "Access denied: You are not enrolled in this course", statusCode: 403 };
  }

  return course;
};