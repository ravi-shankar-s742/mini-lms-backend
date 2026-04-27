import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validate = (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("params", req.params)
      console.log("query", req.query)
      console.log("body", req.body)
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      next();
    } catch (err: any) {
      console.log("err : ", err)
      return next({
        message: err.errors?.[0]?.message || "Bad request",
        statusCode: 400,
      });
    }
  };