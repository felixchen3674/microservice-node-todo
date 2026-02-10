import { Request, Response, NextFunction } from "express";
import { ObjectSchema, ValidationError } from "yup";

export function validate(schema: ObjectSchema<any>) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      req.body = await schema.validate(req.body, { abortEarly: false, stripUnknown: true });
      next();
    } catch (err) {
      if (err instanceof ValidationError) {
        const details = err.inner.map((e) => ({
          field: e.path || "unknown",
          message: e.message,
        }));
        res.status(400).json({ error: "Validation failed", details });
        return;
      }
      next(err);
    }
  };
}
