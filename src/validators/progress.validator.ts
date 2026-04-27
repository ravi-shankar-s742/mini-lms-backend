import { z } from "zod";

export const progressSchema = z.object({
  body: z.object({
    lessonId: z.string().uuid("Invalid lesson ID"),

    lastPosition: z
      .number()
      .int("Last position must be an integer")
      .min(0, "Last position must be 0 or greater"),

    watchPercentage: z
      .number()
      .min(0, "Watch percentage cannot be negative")
      .max(100, "Watch percentage cannot exceed 100"),
  }),
});

export const getCourseProgressSchema = z.object({
  params: z.object({
    courseId: z.string().uuid("Invalid course ID"),
  }),
});