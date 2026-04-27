import { Request, Response } from "express";

export const sendSuccess = (
  res: Response,
  message: string,
  data?: any,
  statusCode = 200
) => {
  const response: any = {
    success: true,
    statusCode,
    message,
  };

  if (data !== undefined) response.data = data;

  return res.status(statusCode).json(response);
};


export const sendPaginated = (
  res: Response,
  message: string,
  data: any[],
  meta: any,
  statusCode = 200
) => {
  return res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    data,
    meta,
  });
};


export const sendError = (
  res: Response,
  req: Request,
  message: string,
  statusCode = 500
) => {
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
};