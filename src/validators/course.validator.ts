import { z } from "zod";

export const createCourseSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Course name must be at least 2 characters")
      .max(100, "Course name must not exceed 100 characters"),

    description: z
      .string()
      .trim()
      .max(500, "Description must not exceed 500 characters")
      .optional()
  })
});