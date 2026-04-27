import { z } from "zod";

export const studentReportSchema = z.object({
  params: z.object({
    studentId: z.string().uuid("Invalid student ID"),
  }),
});

export const courseReportSchema = z.object({
  params: z.object({
    courseId: z.string().uuid("Invalid course ID"),
  }),
});