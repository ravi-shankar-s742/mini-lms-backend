import { Request, Response, NextFunction } from "express";

export const authorize = (role: "ADMIN" | "STUDENT") => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    if (!user || user.role !== role) {
      return next({ message: "Forbidden", statusCode: 403 });
    }

    next();
  };
};