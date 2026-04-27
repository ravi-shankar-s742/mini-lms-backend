import { z } from "zod";

export const enrollSchema = z.object({
  body: z.object({
    studentId: z.string().uuid("Invalid student ID"),
    courseId: z.string().uuid("Invalid course ID"),
  }),
});