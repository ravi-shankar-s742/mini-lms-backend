import { Request, Response, NextFunction } from "express";
import { adminLogin, studentLogin } from "../services/auth.service";
import { sendSuccess } from "../utils/response";


export const loginAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    const result = await adminLogin(email, password);

    return sendSuccess(res, "Login successful", result, 200);
  } catch (err) {
    next(err);
  }
};


export const loginStudent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    const result = await studentLogin(email, password);

    return sendSuccess(res, "Login successful", result, 200);
  } catch (err) {
    next(err);
  }
};