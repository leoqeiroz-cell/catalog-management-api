import { NextFunction, Request, Response } from "express";
import { z, ZodError } from "zod";

type RequestSource = "body" | "params" | "query";

export const validateData = (schema: z.ZodType<unknown>, source: RequestSource) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation error",
        errors: formatZodErrors(result.error)
      });
    }

    res.locals[source] = result.data;
    return next();
  };
};

const formatZodErrors = (error: ZodError) => {
  return error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message
  }));
};
