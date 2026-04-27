import { z } from "zod";

export const createLessonSchema = z.object({
  params: z.object({
    courseId: z.string().uuid("Invalid course ID"),
  }),

  body: z.object({
    title: z
      .string()
      .trim()
      .min(2, "Title must be at least 2 characters")
      .max(150, "Title must not exceed 150 characters"),

    description: z
      .string()
      .trim()
      .max(500, "Description must not exceed 500 characters"),

    videoUrl: z
      .string()
      .trim()
      .url("Invalid video URL"),

    duration: z
      .number()
      .int("Duration must be an integer")
      .positive("Duration must be greater than 0").optional(),
  }),
});