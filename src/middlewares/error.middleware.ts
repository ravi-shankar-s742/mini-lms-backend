import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Error:", err?.message);

  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      success: false,
      statusCode: 400,
      message: "Missing or invalid fields in request body",
      timestamp: new Date().toISOString(),
    });
  }

  return res.status(err?.statusCode || 500).json({
    success: false,
    statusCode: err?.statusCode || 500,
    message: err?.message || "Something went wrong",
    timestamp: new Date().toISOString(),
  });
};



export const notFound = (req: Request, res: Response) => {
  return res.status(404).json({
    success: false,
    statusCode: 404,
    message: `Route ${req.method} ${req.originalUrl} not found`,
    timestamp: new Date().toISOString(),
  });
};